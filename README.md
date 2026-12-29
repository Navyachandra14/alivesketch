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
- Use the **`EN` / `తెలుగు`** button in the header to switch between **Telugu (default)** and **English** across all 270 daily teacher guides and the Photo to Sketch tab.
- Click **`Print`** for a clean 3-row × 4-step desk printout.

## Photo to Sketch Tab (Zero Storage)

- Switch to **Photo to Sketch** in the top tab bar and drop or choose any image.
- Converts it **100% locally in your browser** (no upload, no `localStorage`, cleared on refresh) into the same **4-step monochrome graphite guide**:
  1. Soft `2H` guide
  2. Main lines (`HB`)
  3. Crisp details (`4B`)
  4. Shade & tone (soft wash + diagonal hatching)
- Includes a **Detail** slider, **3×3 grid** toggle, **`▶ Watch`** progressive pencil sweep playback, **Download 4-step sheet (PNG)**, **Download sketch (PNG)**, and **Print**.

## Files

- `index.html` — Minimal 90-day board + Photo to Sketch tab (defaults to Telugu)
- `styles.css` — GitHub-inspired light/dark monochrome stylesheet, Telugu script polish & print sheet
- `data_trees.js` — 90 unique pencil trees
- `data_houses.js` — 90 unique pencil houses
- `data_living.js` — 90 unique pencil animals & people
- `teacher_guides.js` — English ELI5-to-Pro step-by-step teacher guides
- `teacher_guides_te.js` — Telugu ELI5-to-Pro step-by-step teacher guides & UI dictionary
- `photo_sketch.js` — Zero-storage client-side Photo-to-Sketch 4-step generator
- `app.js` — Board renderer, language toggle, tab switcher, contribution grid, and minimal watch modal
- `standalone.html` — Single-file portable bundle
