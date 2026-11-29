# T12 · Deploy workflow + cutover

**Phase 1 completed 2026-11-09.** Abhiman authorized the launch.
**Depends on:** T11 · **Parallel-safe:** no
**Read first:** `02-ARCHITECTURE.md` (Deploy, Analytics)

## Owns
`.github/workflows/pages.yml`, `README.md`.

## Steps
1. Rewrite `pages.yml`: checkout → `actions/setup-node` (20, npm cache) → `npm ci` → `npm run build`
   with `PUBLIC_GA_MEASUREMENT_ID: ${{ vars.GA_MEASUREMENT_ID }}` → `actions/upload-pages-artifact` (`dist`) →
   `actions/deploy-pages`. Pin every action to a commit SHA (as the current workflow does). Keep
   `concurrency: pages`, minimal permissions, triggers: push to `main` + `workflow_dispatch`.
2. Add a PR check workflow (build only, no deploy) so `revamp-v2` PRs show green/red. Use `persist-credentials: false` on
   checkout, and add `.github/dependabot.yml` for `npm` and `github-actions` (weekly) per `04-SECURITY.md`.
3. Rewrite `docs/DEVELOPMENT.md` (the README stays two lines): stack, `npm run dev`, adding photos (link `PHOTOGRAPHY_WORKFLOW.md`), adding an article,
   adding picks, editing copy in `src/data/copy/`, GA variable, deploy.
4. Open a PR `revamp-v2` → `main` with screenshots (desktop + mobile, paper pages and darkroom pages) and the T11 scores.
5. **Stop and ask Abhiman** before merging. After merge: confirm the Pages run succeeds, the custom domain
   serves the new site over HTTPS, `/academia/`, `/notes/` and `/recommendations/` redirect, `/404` works,
   and GA fires (if the variable is set).

## Acceptance

- [x] The PR build check and Pages deployment passed. The live checks on 2026-11-09 are recorded below.
- [x] The handoff identifies the pre-launch commit and the procedure for reverting the launch.

## Phase 1 launch on 2026-11-09

[PR #4](https://github.com/abhiman-gupta/abhiman-gupta-dot-com/pull/4) merged as `1d4fe398089b02641af829bd254c0cb8aa725024` after the PR build check passed.
The build and deploy jobs both succeeded in [Pages run 42700017445](https://github.com/abhiman-gupta/abhiman-gupta-dot-com/actions/runs/42700017445).

- **Site checks.** Home, Professional, Photography and both photo albums loaded at `https://abhimangupta.com/`.
  Film-roll controls, mobile navigation and YouTube playback worked. The legacy routes `/academia/`, `/recommendations/`,
  `/notes/` and `/contact/` redirected. An unknown route returned the custom 404, and all 11 sampled image, script and stylesheet assets loaded.
- **Domain checks.** Authoritative DNS returned `abhiman-gupta.github.io` for the GoDaddy `www` CNAME.
  `https://www.abhimangupta.com/` redirected to `https://abhimangupta.com/`. The Pages API returned `verified` for
  `protected_domain_state` and `true` for `https_enforced`. Keep the TXT record at `_github-pages-challenge-abhiman-gupta.abhimangupta.com`.
- **Rollback at launch.** To undo the Phase 1 cutover, revert PR #4's merge relative to its first parent,
  `62986079ac24e9f8a4fe06147bc4be20d30d17fb` (the pre-launch `main`), and let the normal Pages workflow deploy
  the revert. Keep the corrected CNAME and the verification TXT record in place during a site rollback.
