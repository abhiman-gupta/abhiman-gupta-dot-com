# Development

Built with [Astro](https://astro.build), deployed to GitHub Pages. Moved here from the README (2026-11-10).
## Run it locally

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## What's where

| Path | What it is |
| --- | --- |
| `src/pages/` | Pages: Home, Professional, Photography, Recommended, 404 |
| `src/layouts/Base.astro` | Header, footer, security policy, analytics |
| `src/lib/photos.ts` | Reads locations from `photography/locations/` at build time |
| `src/styles/global.css` | Colors, type, layout |
| `photography/locations/` | One folder per collection (photos named 01.jpg, 02.jpg, … plus `location.json`), shown on the Photography page. `"hidden": true` leaves one out, `"featured": true` lists it first |
| `public/textures/earth.jpg` | Globe terrain: Natural Earth II, public domain (naturalearthdata.com) |
| `docs/revamp/` | Design system, decisions, security notes and plans for future pages (`05-FUTURE.md`) |

## Common edits

- **Photos:** follow `PHOTOGRAPHY_WORKFLOW.md`.
- **Recommended** (articles, X posts; Shark Tank pitches parked in `docs/revamp/05-FUTURE.md`): one line each in `src/data/recommended.json`.
- **Home text:** `src/pages/index.astro`.

## Deploy

Every push to `main` builds and deploys via `.github/workflows/pages.yml`. Pull requests run a build check.
Google Analytics 4 loads only when the repository variable `GA_MEASUREMENT_ID` is set (ads and signals disabled).

The November 9, 2026 Phase 1 launch record includes the Pages run, live checks, domain verification and rollback procedure.
See the [Phase 1 deployment handoff](revamp/tasks/T12-deploy-cutover.md#phase-1-launch-on-2026-11-09).

## Security

The site ships a strict Content-Security-Policy, self-hosts its fonts, and has no forms or server code.
Account and DNS recommendations are in `docs/revamp/04-SECURITY.md`.
