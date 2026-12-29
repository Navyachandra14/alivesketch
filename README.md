# AliveSketch — 30-Day Motion Drawing Coach

An interactive, zero-dependency sketchbook web app that helps beginners move from stiff static shapes to lively, expressive motion drawing in 30 guided days.

## What's New in AliveSketch Studio

- **30 Unique Step-by-Step Lessons** across 3 structured phases:
  - **Phase 1: Shapes & Liveliness (Days 1–10)** — Line of action, organic wind curves, squash & stretch, S-curve drift, tilt, waves, anticipation, leap arcs, secondary drift.
  - **Phase 2: Movement & Weight (Days 11–20)** — Walk cycles, sprinting momentum, leaping hangtime, counterbalance, pendulum arcs, billowing cloth, banking flight, galloping stretch, heeling sails, opposing wind.
  - **Phase 3: Living Scenes (Days 21–30)** — Unified breeze scenes, rainy atmosphere, dusk lantern glow, spinning windmill, campfire flicker, kite tension, lake rowing, swirling autumn leaves, rooftop silhouette, morning journey finale.
- **Stroke-by-Stroke SVG Animation Playback**: Each line animates sequentially using `getTotalLength()` and `stroke-dashoffset` with variable speed (`0.6×`–`2.2×`), step replay, and terracotta highlighting for new strokes.
- **Interactive Vector Tracing Canvas**: HiDPI overlay synced pixel-for-pixel with the `300×220` guide viewBox, featuring Pen, Wash Marker, Eraser, 5 ink swatches, brush size, pressure sensitivity (for stylus/pen input), guide opacity, drafting grid, Undo/Redo, Clear, per-day `localStorage` autosave, and high-res PNG export (`1200×880`).
- **Studio Design**: Warm cotton-paper light theme and drafting dark mode, mobile `Studio / 30-Day Plan` tabs, search and phase filtering, progress ring, and keyboard shortcuts (`←`/`→`, `Space`, `G`, `Ctrl+Z`, `D`).

## Files

- `index.html` — Main studio application
- `styles.css` — Light/dark design system and responsive layout
- `lessons.js` — Complete 30-day incremental SVG curriculum
- `app.js` — Animation engine, tracing canvas, storage, and PNG exporter
- `original.html` — Preserved copy of the initial single-file prototype

## Run Locally

Open `index.html` directly in any modern browser, or serve it with:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.
