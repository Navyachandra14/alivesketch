# AliveSketch — 30-Day Pencil Drawing Video Guide

A calm, monochrome **video-style step-by-step pencil reference app** designed to sit right beside your physical sketchbook. No drawing canvas, no colors—just pure graphite (`2H`, `HB`, `4B`, shading) built from simple shapes and numbers.

## 30-Day Curriculum (100% Unique)

Every single day alternates across **Tree**, **House**, **Person**, and **Animal** using memorable shape & number shortcuts:

- **Animals (8):** Swan (`2`), Songbird (`3`), Sleepy Cat (`6`), Sitting Bunny (`8`), Wise Owl (`8`), Fluffy Squirrel (`5`), Pond Duck (`2`), Happy Dog (`6`)
- **Trees (7):** Wind-Bent Oak (`Y`), Pine (`△△`), Apple Tree (`11 O`), Palm Tree (`J`), Weeping Willow (`Y ︵`), Birch Pair (`11 11`), Bonsai (`S`)
- **Houses (8):** Cottage (`△□`), Lighthouse (`⏢ O`), Mushroom House (`◠ 11`), Log Cabin (`▭ △`), Windmill (`A X`), Round-Door House (`◠ O`), Boathouse (`△ ≈`), Oak Treehouse (`Y □`)
- **People (7):** Walking Figure (`O /`), Sprinter (`∠ O`), Umbrella Walk (`◠ 1`), Joyful Leaper (`X O`), Bench Reader (`4 L`), Fisherman (`C J`), Twirling Dancer (`S △`)

## Features

- **Animated Sharpened Pencil Follower** — moves smoothly along the exact `(x, y)` tip of every stroke via `getPointAtLength()` and `requestAnimationFrame`
- **Real Video Timeline Scrubber** — drag or click anywhere along the bar to rewind or freeze mid-stroke
- **Pause / Step Mode** (on by default) — automatically pauses after each step so you can draw on paper, or switch to **Continuous** video playback
- **Speed & Practice Controls** — `0.5×`–`2×` speed, **Loop** single step, toggle **2H Guide**, **Grid**, **Mirror**, **Desk View** (zen full-stage), and **Night Desk** mode
- **All-Steps Visual Strip & Printable Sheet** — view Steps 1–4 side-by-side beneath the player or click **Print Sheet** for a clean desk printout
- **Progress & Daily Streak** — tracked locally in `localStorage`

## Files

- `index.html` — Video guide studio UI
- `styles.css` — Monochrome paper & graphite theme (including `@media print`)
- `lessons.js` — 30 unique pure-pencil lessons (120 steps total)
- `app.js` — `requestAnimationFrame` timeline & pencil-tip engine
- `standalone.html` — Single-file portable bundle
- `original.html` — Initial prototype backup

## Run Locally

Open `index.html` or `standalone.html` in any browser, or run:

```bash
python3 -m http.server 8000
```
