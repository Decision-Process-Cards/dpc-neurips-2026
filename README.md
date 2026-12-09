# Decision-Process Cards

Website for **Decision-Process Cards: Rethinking How RL Claims Are Reported**
(Anvi Kohli, Vedant Khandelwal, Rishit Agrawal, Rahul Maity, Amit Sheth),
accepted at NeurIPS 2026 as a position paper.

- Site: https://decision-process-cards.github.io/dpc-neurips-2026/
- Paper: [decision-process-cards-neurips-2026.pdf](decision-process-cards-neurips-2026.pdf)
- Poster: [poster.html](https://decision-process-cards.github.io/dpc-neurips-2026/poster.html) (zoomable), or the image [decision-process-cards-neurips-2026-poster.png](assets/poster/decision-process-cards-neurips-2026-poster.png)
- Contact: Anvi Kohli, anvikohli.work@gmail.com

## Pages

| File | Content |
|---|---|
| `index.html` | Overview: the claim-ceiling idea, abstract, audit headlines, cite and share |
| `why.html` | The case for one reporting standard for RL claims |
| `template.html` | The card: ten fields, tiers, stage test, blank card (Markdown, LaTeX, JSON), FAQ |
| `examples.html` | Seven worked cards, each with excerpts from the source paper |
| `compare.html` | One field read across all seven worked cards |
| `poster.html` | The NeurIPS 2026 poster in a zoomable viewer, with links to open or download the full-size image |

## Assets

- `assets/site.css`, `assets/logo.svg`: shared style and logo.
- `assets/cards/*.js`: the worked cards, one file per method. `assets/cards/cards.json` is the same data in the JSON form described by `assets/dpc.schema.json`.
- `assets/shots/`: highlighted excerpts from the source papers, with `manifest.js`.
- `assets/poster/`: the poster at full size (PNG, 3456 × 2304) and as WebP at 1200 px, 2000 px and full size for the viewer.

## Updating the cards

The site is static and needs no build step. After editing a card in `assets/cards/`:

```sh
node tools/build_json.mjs                 # regenerate assets/cards/cards.json
python3 tools/snap.py <folder-of-source-pdfs>   # regenerate the paper excerpts (needs poppler and Pillow)
```

## Citation

```bibtex
@inproceedings{kohli2026decisionprocesscards,
  title     = {Decision-Process Cards: Rethinking How RL Claims Are Reported},
  author    = {Kohli, Anvi and Khandelwal, Vedant and Agrawal, Rishit and Maity, Rahul and Sheth, Amit},
  booktitle = {Advances in Neural Information Processing Systems (NeurIPS)},
  year      = {2026},
  note      = {Position paper},
  url       = {https://decision-process-cards.github.io/dpc-neurips-2026/}
}
```
