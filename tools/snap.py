#!/usr/bin/env python3
"""Build paper snapshots for the worked examples.

For every `before.claims[].quote` in assets/cards/*.js this finds the passage in the
source PDF, crops the paragraph it sits in, highlights the quoted words, and writes
assets/shots/<card>-<n>.webp plus assets/shots/manifest.js.

Usage:  python3 tools/snap.py <dir-with-source-pdfs>
The PDF directory is not part of the site; see PDFS below for the expected file names.
Needs: poppler (pdftotext, pdftoppm), node, Pillow.
"""
import io, json, re, subprocess, sys, unicodedata
import xml.etree.ElementTree as ET
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
CARDS = ROOT / "assets" / "cards"
OUT = ROOT / "assets" / "shots"
PDFS = {  # card id -> path under the PDF directory
    "instructgpt": "instructgpt/instructgpt.pdf",
    "dpo": "dpo/dpo.pdf",
    "deepseekmath": "grpo/paper.pdf",
    "deepseek-r1": "r1/paper.pdf",
    "dapo": "dapo/dapo.pdf",
    "agent-lightning": "agentlightning/al.pdf",
    "reflexion": "reflexion/rx.pdf",
}
DPI = 170
HILITE = (255, 233, 120)  # highlighter yellow, multiplied over the page
MAX_LINES_CONTEXT = 4       # lines kept either side when a block is very tall
MAX_BLOCK_PT = 250           # taller blocks are trimmed to the quote plus context


def norm(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).lower()
    return re.sub(r"[^a-z0-9]", "", s)


def load_cards():
    js = (
        "global.window={};"
        "for(const f of require('fs').readdirSync(process.argv[1]))"
        " if(f.endsWith('.js')&&f!=='cards.js') require(require('path').join(process.argv[1],f));"
        "process.stdout.write(JSON.stringify(window.DPC_CARDS))"
    )
    out = subprocess.run(["node", "-e", js, str(CARDS)], check=True, capture_output=True, text=True).stdout
    return json.loads(out)


def parse_pdf(pdf: Path):
    """Return pages: [{w,h,lines:[{block, words:[(text,x0,y0,x1,y1)]}]}]"""
    text = subprocess.run(["pdftotext", "-bbox-layout", str(pdf), "-"], check=True, capture_output=True).stdout.decode("utf-8", "replace")
    text = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f]", "", text)
    text = re.sub(r"<!DOCTYPE[^>]*>", "", text)
    root = ET.fromstring(text)
    ns = "{http://www.w3.org/1999/xhtml}"
    pages = []
    for pg in root.iter(ns + "page"):
        page = {"w": float(pg.get("width")), "h": float(pg.get("height")), "lines": []}
        bi = 0
        for blk in pg.iter(ns + "block"):
            bi += 1
            for ln in blk.iter(ns + "line"):
                words = [
                    (w.text or "", float(w.get("xMin")), float(w.get("yMin")), float(w.get("xMax")), float(w.get("yMax")))
                    for w in ln.iter(ns + "word")
                ]
                if words:
                    page["lines"].append({"block": bi, "words": words})
        pages.append(page)
    return pages


def find(pages, quote, hint=None):
    q = norm(quote)
    order = list(range(len(pages)))
    if hint and 1 <= hint <= len(pages):
        order.remove(hint - 1)
        order.insert(0, hint - 1)
    for pi in order:
        chars, owner = [], []
        for li, ln in enumerate(pages[pi]["lines"]):
            for wi, w in enumerate(ln["words"]):
                n = norm(w[0])
                chars.append(n)
                owner.extend([(li, wi)] * len(n))
        s = "".join(chars)
        at = s.find(q)
        if at >= 0:
            hit = sorted(set(owner[at:at + len(q)]))
            return pi, hit
    return None, None


def crop_region(page, hit):
    lines = page["lines"]
    hit_lines = sorted({li for li, _ in hit})
    blocks = {lines[li]["block"] for li in hit_lines}
    block_lines = [i for i, ln in enumerate(lines) if ln["block"] in blocks]
    lo, hi = min(block_lines), max(block_lines)
    # very tall block: keep a few lines of context either side of the quote
    y0 = min(w[2] for w in lines[lo]["words"]); y1 = max(w[4] for w in lines[hi]["words"])
    if (y1 - y0) > MAX_BLOCK_PT:
        lo = max(lo, hit_lines[0] - MAX_LINES_CONTEXT)
        hi = min(hi, hit_lines[-1] + MAX_LINES_CONTEXT)
    sel = lines[lo:hi + 1]
    x0 = min(w[1] for ln in sel for w in ln["words"]); x1 = max(w[3] for ln in sel for w in ln["words"])
    y0 = min(w[2] for ln in sel for w in ln["words"]); y1 = max(w[4] for ln in sel for w in ln["words"])
    pad_x, pad_y = 16, 9
    return (max(0, x0 - pad_x), max(0, y0 - pad_y), min(page["w"], x1 + pad_x), min(page["h"], y1 + pad_y))


def render(pdf, pno, box):
    k = DPI / 72.0
    x, y = int(box[0] * k), int(box[1] * k)
    w, h = int((box[2] - box[0]) * k), int((box[3] - box[1]) * k)
    png = subprocess.run(
        ["pdftoppm", "-r", str(DPI), "-f", str(pno), "-l", str(pno), "-x", str(x), "-y", str(y),
         "-W", str(w), "-H", str(h), "-hide-annotations", "-png", str(pdf)],
        check=True, capture_output=True).stdout
    return Image.open(io.BytesIO(png)).convert("RGB"), k


def highlight(img, k, box, page, hit):
    layer = Image.new("RGB", img.size, (255, 255, 255))
    d = ImageDraw.Draw(layer)
    by_line = {}
    for li, wi in hit:
        by_line.setdefault(li, []).append(page["lines"][li]["words"][wi])
    for words in by_line.values():
        x0 = min(w[1] for w in words); x1 = max(w[3] for w in words)
        y0 = min(w[2] for w in words); y1 = max(w[4] for w in words)
        r = [(x0 - box[0]) * k - 3, (y0 - box[1]) * k - 1, (x1 - box[0]) * k + 3, (y1 - box[1]) * k + 2]
        d.rounded_rectangle(r, radius=4, fill=HILITE)
    return ImageChops.multiply(img, layer)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    pdf_dir = Path(sys.argv[1])
    OUT.mkdir(parents=True, exist_ok=True)
    for old in OUT.glob("*.webp"):
        old.unlink()
    manifest, misses = {}, []
    for card in sorted(load_cards(), key=lambda c: c.get("order", 0)):
        cid = card["id"]
        pdf = pdf_dir / PDFS.get(cid, "")
        if cid not in PDFS or not pdf.exists():
            misses.append(f"{cid}: no PDF"); continue
        pages = parse_pdf(pdf)
        groups = {}   # (page, box) -> list of hits, so quotes from one paragraph share one image
        for n, claim in enumerate(card.get("before", {}).get("claims", []), 1):
            pi, hit = find(pages, claim["quote"], claim.get("page"))
            if pi is None:
                misses.append(f"{cid} claim {n}: quote not found: {claim['quote'][:60]}"); continue
            if claim.get("page") and claim["page"] != pi + 1:
                misses.append(f"{cid} claim {n}: card says page {claim['page']}, found on page {pi + 1}")
            box = crop_region(pages[pi], hit)
            key = (pi, tuple(round(v) for v in box))
            g = groups.setdefault(key, {"box": box, "hits": [], "quotes": []})
            g["box"] = (min(g["box"][0], box[0]), min(g["box"][1], box[1]), max(g["box"][2], box[2]), max(g["box"][3], box[3]))
            g["hits"].extend(hit); g["quotes"].append(claim["quote"])
        for i, ((pi, _), g) in enumerate(groups.items(), 1):
            page = pages[pi]
            img, k = render(pdf, pi + 1, g["box"])
            img = highlight(img, k, g["box"], page, sorted(set(g["hits"])))
            name = f"{cid}-{i}.webp"
            img.save(OUT / name, "WEBP", quality=86, method=6)
            for q in g["quotes"]:
                manifest.setdefault(cid, {})[norm(q)[:80]] = {
                    "src": f"assets/shots/{name}", "w": img.size[0], "h": img.size[1], "page": pi + 1,
                }
            print(f"ok  {name}  p{pi + 1}  {img.size[0]}x{img.size[1]}  quotes={len(g['quotes'])}")
    (OUT / "manifest.js").write_text(
        "/* Generated by tools/snap.py: paper excerpts for the worked examples. */\n"
        "window.DPC_SHOTS = " + json.dumps(manifest, indent=1) + ";\n")
    if misses:
        print("MISSES:\n  " + "\n  ".join(misses))


if __name__ == "__main__":
    main()
