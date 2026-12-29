# AliveSketch — 90-Day Pencil Drawing Log

A simple, GitHub-inspired monochrome **3-panel daily drawing log** for practicing on real paper with a pencil. Every single day for **90 days** gives you **3 unique drawings** (270 total) built from simple shapes and numbers — no colors, no clutter, no button overload.

## What You Draw Every Day

1. **Panel 1 · Tree** — 90 unique trees across 12 families (Oak, Pine, Orchard, Palm, Willow, Birch, Bonsai, Baobab, Acacia, Banyan, Cypress, Winter Bare Branch)
2. **Panel 2 · House** — 90 unique houses across 12 styles (Cottage, Lighthouse, Mushroom House, Log Cabin, Windmill, Round-Door Hobbit Home, Stilt Boathouse, Treehouse, Tower/Pagoda, A-Frame Chalet, Dome/Igloo/Yurt, Silo Barn)
3. **Panel 3 · Animal / Person** — 90 unique animals (60) and people (30) built from numbers & simple shapes (`2`, `3`, `5`, `6`, `7`, `8`, `O`, `/`, `C`, `S`, `X`, `4`, `L`, `△`, `◠`, `U`)

## Simple Workflow

- Open any day (`←` / `→`, Day dropdown, or click any square in the **90-day drawing log** grid).
- Follow **Steps 1 → 2 → 3 → 4** side-by-side right inside each panel on your paper.
- Click **`▶ Watch`** (or any step frame) to open a minimal animated pencil playback modal with play/pause and a scrubber.
- Click **`Mark done`** on each panel — when all 3 are checked, that day fills dark in the 90-day progress grid (saved locally in `localStorage`).
- Click **`Print`** for a clean 3-row × 4-step desk printout.

## Files

- `index.html` — Minimal 3-panel daily board UI
- `styles.css` — GitHub-inspired light/dark monochrome stylesheet & print sheet
- `data_trees.js` — 90 unique pencil trees
- `data_houses.js` — 90 unique pencil houses
- `data_living.js` — 90 unique pencil animals & people
- `app.js` — Board renderer, contribution grid, storage, and minimal watch modal
- `standalone.html` — Single-file portable bundle
