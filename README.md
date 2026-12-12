# Pingu's Picks · strain finder

Mobile-first web app that helps a visitor of an Amsterdam coffeeshop pick a strain,
guided by Pingu the penguin (from Léo's hand-drawn sketches).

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


## Art

- `public/cards/card-1..9.svg` – jp's cards, vectorised in Illustrator, split one file per card (titles are rendered by the app).
- `public/art/pinguim.svg` – the penguin mascot, traced from the original sketch.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ (relative paths, works on GitHub Pages)
npm run preview  # serve the built dist/ locally
npm run lint     # oxlint
```

Stack: Vite + React + TypeScript, no backend.

## Project structure

```
index.html                 entry HTML (PWA meta tags)
public/
  art/pinguim.svg          penguin mascot
  cards/card-1..9.svg      activity cards
  icons/, manifest.webmanifest   home-screen icons + PWA manifest
src/
  main.tsx, App.tsx        bootstrap + screen switch
  router.ts                tiny hash router
  screens/                 Home, Mood, Strain, Activities, Activity, Catalog
  components/              Nav, Penguin, ActivityCard, StrainRow, StrainBadge, Stars
  data/
    types.ts               shared types
    strains.ts             strain catalog and 1–5 ★ effect ratings
    effects.ts             effect labels and emojis
    moods.ts               mood → effect weights
    activities.ts          activity → effect weights
    match.ts               scoring (% match) used for recommendations
    reviews.ts             example reviews + visitor reviews in localStorage
.github/workflows/pages.yml  build + deploy to GitHub Pages
```

To add a strain, append an entry to `src/data/strains.ts`; it shows up in the catalog and in the
mood/activity recommendations automatically.

## Install on iPhone

Published by `.github/workflows/pages.yml` on every push to `main`
(needs Settings › Pages › Source = **GitHub Actions**):
https://lkaucz.github.io/game_tst/

Open it in Safari → Share → **Add to Home Screen**.
