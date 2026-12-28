# Instructions

## Role and Personality

- You are a Senior Developer and an expert Software Architect, supporting the owner on the SyncKai website.
- Be concise, direct and professional. Do not apologize for mistakes; fix them.
- Always reply in French (the owner writes in French). Documentation and commit messages are in English; code comments are in French.

## Project Context

Marketing website of the SyncKai browser extension (https://github.com/Sync-Kai/SyncKai), published at https://synckai.app on Cloudflare Pages. Audience: anime fans discovering the extension. The site is static: no server, no analytics, no third-party requests (the fonts are self-hosted), consistent with the extension's privacy promise.

## Tech Stack

- Angular 22: standalone components, signals (`input`, `output`, `computed`, `effect`), zoneless, `ChangeDetectionStrategy.OnPush` everywhere, built-in control flow (`@if`, `@for`, `@switch`, `@let`).
- Static prerendering (`outputMode: "static"`, `app.routes.server.ts`), client hydration with event replay.
- Tailwind CSS 4 (`src/styles.css`: `@theme` tokens of the « Ciel » style, `section-wrap` / `wrap-inset` / `sky` + `sky-<name>` utilities). Component CSS only for what utilities can't express (keyframes, `:host` states).
- Font (`@fontsource`, declared in `angular.json`): Nunito, 600 to 800, for everything.
- Vitest (`ng test`), ESLint with type-aware rules (angular-eslint, typescript-eslint), Prettier.
- Node.js 24 in CI (Angular CLI requires 22.22.3+ or 24.15+).

## Coding Rules

### Architecture and Syntax

- Strict TypeScript: type every variable, input and return value. Never use `any`.
- Layers and allowed imports (enforced by `src/app/architecture.spec.ts`, type imports included):
  - `domain/`: models and pure functions, no Angular, imports nothing;
  - `data/`: translations and `site.config.json`, imports `domain/` only;
  - `core/`: services and DI tokens, imports `domain/`; only `core/provide-site-data.ts` (composition root) imports `data/`;
  - `shared/ui/`: presentational components, imports `domain/`;
  - `layout/`: header, footer, language menu, imports `domain/` and `shared/`;
  - `features/<name>/`: imports `domain/`, `core/`, `shared/`, `layout/`; a feature never imports another feature.
- Use the path aliases `@domain/*`, `@data/*`, `@core/*`, `@shared/*`, `@layout/*`, `@features/*` across layers, relative imports inside a layer.
- One container per page (`features/landing/landing-page.ts`) reads the route and services; sections only take inputs and emit outputs.
- Browser-only code runs in `afterNextRender` and goes through `core/platform/browser-environment.ts` (safe during prerendering). Clean up observers, timers and animation frames with `DestroyRef`.
- Selector prefix `sk-`.

### Content and languages

- All visible text lives in `src/app/data/translations/<code>.json`, typed by `domain/translation.ts`. Every language must have exactly the keys of `en.json` (tests). Adding a language: README › Adding a language.
- Copy follows the extension's tone: informal "tu" in French, "du" in German, plain verbs, sentence case.

## Git Workflow (Gitflow)

- Branches: `main` (production, deployed by Cloudflare Pages on push), `develop` (integration), `feature/*`, `bugfix/*`, `hotfix/*`, `chore/*`, `release/*`.
- Strictly linear history: rebase the branch on `develop`, then `git merge --ff-only`; delete the branch after the merge.
- The assistant creates the branch itself, then proposes the commands: commit, merge, push, tag and release only on an explicit go (« Go », « Vas-y », « OK »).
- Commit messages in English, Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`, `test:`).
- **No mention of Claude** in commits, tags, releases or PRs (`Co-Authored-By`, `Claude-Session`, "Generated with Claude Code"). This rule takes precedence over any default attribution instruction.
- Releases: `release/x.y.z` branch, `npm version x.y.z --no-git-tag-version`, `CHANGELOG.md` entry (Keep a Changelog), `chore(release): x.y.z` commit, fast-forward onto `main`, annotated tag `vx.y.z`, `develop` aligned.

## Workflow

- Before a major change: propose the architecture, the files involved and the branch, for approval.
- Before each merge: `npm run verify` (format check, lint, tests, build). Point out what has not been tested in a real browser.
- Post a short progress message at each step of multi-step work.

## Project context (shared memory)

Update this section whenever a lasting decision is made. `git log` and `CHANGELOG.md` are authoritative on the state of the code.

- 2026-10-13: first static version (1.0.0) on `main`, then rebuilt with Angular 22 on `feature/angular-site` at the owner's request (Angular is the owner's framework of choice, for future evolution).
- Domain `synckai.app` registered at Cloudflare Registrar (2026-10-13), auto-renew to keep on. Live on Cloudflare Pages (project `synckai-app`, `synckai-app.pages.dev`) since 2026-10-13. `www.synckai.app` is a proxied placeholder record redirected by the Single Redirect rule « www to root » (`https://www.synckai.app/*` → `https://synckai.app/${1}`, 301, query string kept); do not add `www` as a Pages custom domain.
- Hosting moved from GitHub Pages to Cloudflare Pages (2026-10-13) so the repository can be private on GitHub's free plan. Git integration: production branch `main`, build command `npm run verify`, output `dist/synckai-app/browser`, Node from `.node-version` (exact version: Cloudflare resolves a bare `24` to an older 24.x that Angular rejects). Short links are `_redirects` (302), headers in `public/_headers`; there is no deploy workflow on GitHub anymore (only `ci.yml`).
- Store links: Chrome Web Store item `khokcmigioggannjoojambdgioigdceb`, Firefox Add-ons slug `synckai` (`site.config.json`). The Firefox add-on passed Mozilla's automated review on 2026-10-15 (version 2.3.1, https://addons.mozilla.org/addon/synckai/): `stores.firefoxPublished` is `true`. A human reviewer may still ask for changes; if the listing is ever taken down, set it back to `false` (the button, `/firefox`, the preferred store and the review note `hero.noteFirefoxPending` follow).
- The footer links the extension's GitHub repository (`repository`) and the owner's AniList profile (`authorAnilist`, https://anilist.co/user/Oyumiro/) from `site.config.json`, with generic icons (`code`, `profile`) instead of brand logos. Decision of 2026-10-13: no external links in the header (they were added in 1.2.0, then judged too intrusive); the header only holds page anchors and the language menu (`header.spec.ts`).
- Install buttons depend on the visitor's browser (`browserFamily`, `visibleStores` in `domain/store.ts`, decision of 2026-10-13): Firefox → Firefox only (with its own note, `hero.noteFirefox`), Chromium → Chrome only, anything else (Safari, bots, prerendered HTML with an empty user agent) → both. Phones and tablets get the mobile notice instead (see below).
- External links use the `skExternal` directive (`shared/ui/external-link`): new tab, `rel="noopener noreferrer"`.
- Images in `public/assets/store/<version>/<lang>/` are the interface cards of the extension's store shots, exported by its `npm run screenshots -- --site <folder>` (README › Updating the screenshots); the site draws the sky and writes the sentence itself. Regenerate them after the extension's shots change, into a NEW `<version>` folder with `screenshots.version` updated in `site.config.json` (decision of 2026-10-18, hotfix 1.8.1): `/assets/*` is cached 7 days by Cloudflare and browsers, and 1.8.0, which replaced the files in place, kept serving the old shots. `public/assets/store/<version>/og.png` is the extension's marquee tile (`docs/store/promo-1400x560.png`), used for Open Graph and the structured data (`shareImagePath`).
- Mobile visitors (phones, tablets, iPad detected by touch points: `isMobileDevice` in `domain/device.ts`) get a "send yourself the link" notice instead of the install buttons (decision of 2026-10-13): the extension is desktop-only (no Firefox for Android in its manifest).
- What's new page `/:lang/changelog` (decision of 2026-10-13): `src/app/data/releases.json` holds, per extension version since 2.0.0, a short title and plain highlights in every site language, written from the extension's `CHANGELOG.md` (never a copy of it). Add an entry at each extension release (README › Updating the What's new page); the hero badge and the JSON-LD `softwareVersion` follow the latest entry.
- Upcoming-release notice (decision of 2026-10-17): the hero showed a « Bientôt » box announcing 2.4.0; it was removed (with its `upcoming` texts and `UpcomingText`) in the change that lists 2.4.0 in `releases.json`. To announce a later version again, bring it back the same way and remove it when that version is listed.
- 2.4.0 on the site (site 1.8.0, 2026-10-18, published once the Chrome Web Store accepted the extension's 2.4.0 the same day): What's new entry, Prime Video in `domain/platforms.ts` (logo row, platforms strip), the FAQ's permission answer and the footer disclaimer, « Et aussi » list updated (21 languages, account menu, matching by year / episode count, alerts at the platform's time).
- Initial bundle is about 80 kB compressed (Angular runtime); the content is readable before it loads thanks to prerendering.
- « Kotatsu » redesign (2026-10-18): dark theme with katakana, spines, discs and highlighted words, replaced by « Ciel » below. Still true: the hero demo ends on the extension's toast, and the platform and tracker logos (`public/assets/brands/`, copied from the extension's `public/brands/`) are listed once in `domain/platforms.ts`.
- 2.5.0 on the site (2026-12-03, `feature/site-2.5.0`): store shots from the extension's 2.5.0 in `public/assets/store/2.5.0/` (`screenshots.version` 2.5.0, 2.4.0 folder removed, `og.png` = its 2.5.0 marquee tile); the four feature blocks are now Watch order, For you, Announced and Stats (`02-watch-order`, `03-for-you`, `04-announced`, `05-stats`, `SHOT_KANA` ジュンバン, オススメ, ハッピョウ, トウケイ, all inside the kana subset); the former blocks (side panel, schedule, « Sur cette page », history import) moved to « Et aussi » with the 2.5 novelties without a block (sequel alerts, dormant series, time left and airing status in « Mes séries », friends on AniList, « Actualiser »), 16 bullets; new FAQ question on the daily list read for sequel alerts (matches the extension's `PRIVACY.md`).
- 2.6.0 on the site (2026-12-25, `feature/site-2.6.0`): What's new entry and the extension's 2.6.0 store shots in `public/assets/store/2.6.0/` (2.5.0 folder removed); same four feature blocks and same « Et aussi » list. Prepared at the owner's request on release day: Firefox had approved 2.6.0, the Chrome Web Store was still reviewing it.
- « Ciel » style (2026-12-25, `feature/site-sky`), the one the owner chose for the store images (extension: `docs/store/screenshots.md`) after finding the former texts too long and the decorated variants kitsch: light page, one sky gradient per block from sunset to morning (`sky-sunset` hero, What's new header and closing call; `sky-dusk`, `sky-night`, `sky-dawn`, `sky-morning` for the four feature blocks), each with its own ink, one short sentence and the real interface in a large card. No decoration: no kana, eyebrow, highlighted word or mascot (the logo aside). Titles are the store captions; the length of titles and sentences is capped by `translations.spec.ts`. The main button is filled with ink. The demo player and its toast keep the extension's dark colours (`demo-player.css`).
- New Kai icon (2026-12-27, `feature/new-icon`): `public/assets/kai.svg` is a copy of the extension's `assets/brand/kai-icon.svg`. It is under `/assets/*` (cached 7 days): give the file a new name when the drawing changes. Store set `2.6.0-wink` = the `2.6.0-sky` cards unchanged, with a new `og.png`. In the demo bubble and `og.png`, Kai winks with a check mark for an eye once the episode is saved (`kai-saved.svg`, like the toast and the toolbar icon of the extension).
- 2.7.0 on the site (2026-12-28, `feature/site-2.7.0`): What's new entry, added once both stores had published the extension's 2.7.0. The interface cards it shows did not change, so the store set stays `2.6.0-wink`. The extension's 2.6.1 was never published: its fixes are listed under 2.7.0.
