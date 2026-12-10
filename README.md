# Pingu's Picks · strain finder

Mobile-first web app that helps a visitor of an Amsterdam coffeeshop pick a strain,
guided by Pingu the penguin (from léo's hand-drawn sketches).

## Flow

1. **Home – "My mood for today is…"**: pick a mood (Creative, Energetic, Lazy day, Social, Sleepy, Just calm/CBD) or jump straight to an activity card.
2. **Mood screen**: animated penguin scene, recommended strains (with % match) and recommended activities.
3. **Strain detail**: type, THC/CBD, best seller / slow burn badges, qualities (smell, taste, duration),
   1–5 ★ rating per effect, "This strain is ideal for…" with activity cards, and a
   "Tell us your experience!" review section (saved in the browser's localStorage).
4. **Activities**: the 9 illustrated cards (Dating, Eating, Riding a bike, Playing Games ×2, Sunbathing,
   Playing Guitar, Cooking, Sunny Day). Each card lists the strains that suit it.
5. **Catalog**: every strain with 1–5 ★ for agitation/energy, relaxation, sleep, euphoria, creativity,
   focus and munchies. Search, filter by type, sort by effect.

Recommendations are computed from effect weights (`src/data/moods.ts`, `src/data/activities.ts`)
against strain ratings (`src/data/strains.ts`) in `src/data/match.ts`.

> ⚠️ **All strain data is placeholder.** Ratings, percentages and notes are examples to drive the UI.
> Replace `src/data/strains.ts` with the shop's real menu.

## Art

- `public/cards/card-1..9.svg` – léo's cards, vectorised in Illustrator, split one file per card (titles are rendered by the app).
- `public/art/pinguim.svg` – the penguin mascot, traced from the original sketch.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ (relative paths, works on GitHub Pages)
```

Stack: Vite + React + TypeScript, no backend.

## Install on iPhone

Published by `.github/workflows/pages.yml` on every push to `main`
(needs Settings › Pages › Source = **GitHub Actions**):
https://lkaucz.github.io/game_tst/

Open it in Safari → Share → **Add to Home Screen**.
