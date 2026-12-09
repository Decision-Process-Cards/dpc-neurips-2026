# Decision-Process Cards

Website for **Decision-Process Cards: Rethinking How RL Claims Are Reported**
(Anvi Kohli, Vedant Khandelwal, Rishit Agrawal, Rahul Maity, Amit Sheth),
accepted at NeurIPS 2026 as a position paper.

- Site: https://decision-process-cards.github.io/dpc-neurips-2026/
- Paper: [decision-process-cards-neurips-2026.pdf](decision-process-cards-neurips-2026.pdf)
- Contact: Anvi Kohli, anvikohli.work@gmail.com

## Pages

| File | Content |
|---|---|
| `index.html` | Overview: the claim-ceiling idea, abstract, audit headlines, cite and share |
| `why.html` | The case for one reporting standard for RL claims |
| `template.html` | The card: ten fields, tiers, stage test, blank card (Markdown, LaTeX, JSON), FAQ |
| `examples.html` | Seven worked cards, each with excerpts from the source paper |
| `compare.html` | One field read across all seven worked cards |

## Assets

- `assets/site.css`, `assets/logo.svg`: shared style and logo.
- `assets/cards/*.js`: the worked cards, one file per method. `assets/cards/cards.json` is the same data in the JSON form described by `assets/dpc.schema.json`.
- `assets/shots/`: highlighted excerpts from the source papers, with `manifest.js`.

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
