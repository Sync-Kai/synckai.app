# Changelog

All notable changes to the SyncKai website are documented here.
Format based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), versions follow [SemVer](https://semver.org/).

## [Unreleased]

## [1.14.0] - 2026-12-28

### Added

- What's new: version 2.7.0 of the extension (new icon, toolbar icon that follows the syncs, Disney+ next-episode fix, *Watching* up to date at once), in every language.

## [1.13.1] - 2026-12-27

### Changed

- Demo bubble and share image: once the episode is saved, Kai winks with a check mark for an eye, instead of a green ✓ over the icon.

## [1.13.0] - 2026-12-27

### Changed

- The extension's new icon, Kai drawn by a sync arrow: site logo, browser tab, demo bubble and share image.

## [1.12.0] - 2026-12-25

### Changed

- New look, the « Ciel » style of the extension's store images: a light page, one sky gradient per block, one short sentence and the real interface in a large card, on the home page and on What's new.
- Shorter texts in every language: hero, steps, feature blocks, privacy; « And also » goes from 16 sentences to 8 short lines. The FAQ is unchanged.
- The interface images are exported at double density, without the background, and the share image is the new store banner.

### Removed

- The decoration of the former look: katakana, eyebrows, discs, highlighted words, and the M PLUS Rounded 1c font.

## [1.11.0] - 2026-12-25

### Added

- What's new: version 2.6.0 of the extension (Netflix history import from the downloaded file, time left and tab reopened during that import, anime films on Prime Video, better season matching on Disney+, dropped and on-hold series left unchecked in the import preview, the Firefox popup size fixed), in every language.

### Changed

- The feature blocks and the share image use the extension's 2.6.0 store shots.

## [1.10.0] - 2026-12-03

### Changed

- The feature blocks show the extension's 2.5.0: watch order, « For you » suggestions, the « Announced » calendar and Stats, with the new store screenshots in every language; the share image is the new store banner.
- « And also » now lists the side panel, the week's schedule, « On this page », the history import and the 2.5 novelties without a block (sequel alerts, dormant series, time left and airing status, friends on AniList, « Refresh »).

### Added

- FAQ: why SyncKai reads your list once a day (sequel alerts), and how to turn it off.

### Fixed

- FAQ: two button names in the English and German answer about a wrong season now match the extension.

## [1.9.0] - 2026-11-16

### Added

- What's new: version 2.5.0 of the extension (sequel alerts and the Announced calendar, the watch order next to the video, « For you » suggestions, the new popup with its side rail and Stats, the airing status and time left in « My series », friends on AniList), in every language.

## [1.8.1] - 2026-10-18

### Fixed

- The feature blocks showed the screenshots of the previous version of the extension, cropped: the new ones were published under the same file names, which Cloudflare and browsers keep in cache for a week. The store images now live in a folder named after the extension version (`assets/store/2.4.0/`), and the share image moved with them.

## [1.8.0] - 2026-10-18

### Added

- What's new: version 2.4.0 of the extension (new interface, 21 languages, Prime Video, smarter matching, new-episode alerts at the platform's time, redesigned player notifications), in every language.
- Prime Video among the supported platforms (optional, anime only), with the logos of every platform and list service next to their names.

### Changed

- The site follows the redesigned interface of the extension 2.4.0: its dark « Kotatsu » colours and fonts, the Kai logo with シンカイ, and the editorial layout of its new store images (a katakana watermark on the left edge, a short uppercase label, one highlighted word per title, the platforms → AniList / MyAnimeList logo row).
- The hero demo ends on the extension's new notification, and the feature blocks show the 2.4.0 screens.
- The preview image shared on social networks is the new store banner.

### Removed

- The "Coming soon" box: version 2.4.0 is out.

## [1.7.0] - 2026-10-17

### Added

- A "Coming soon" box under the install buttons announces the next version of the extension: a fully redesigned interface translated into 21 languages, Prime Video support, more reliable anime matching using the year and the episode count, and new episode alerts at the time they come out on the viewer's platform.

## [1.6.0] - 2026-10-15

### Changed

- The Firefox add-on is public on Firefox Add-ons: the Firefox button now links to it (and is the only one shown to Firefox visitors), `/firefox` leads to the listing, and the structured data list both stores. Firefox visitors get their own note under the buttons ("Works with Firefox 142 or later") instead of the one about Chromium browsers.

## [1.5.0] - 2026-10-13

### Added

- On phones and tablets, where the extension can't be installed, the install buttons give way to a short message with a "Send the link" button: it opens the system share menu, or copies the link when there is none.
- FAQ: why the browser warns that SyncKai can read and change data on some sites, and what it actually reads.
- What's new page (`/en/changelog`, `/fr/changelog`, `/de/changelog`): each version of the extension since 2.0.0 in a few plain sentences, in every language, with a link to the full technical changelog. A badge above the home page title announces the latest version, and the footer's "What's new" link leads to the page instead of GitHub.
- Structured data (schema.org `SoftwareApplication`) on each language page, so search engines know SyncKai is a free browser extension.

### Fixed

- The header links point to the home page sections from any page, and the language menu stays on the current page.

## [1.4.0] - 2026-10-13

### Changed

- Install buttons follow the visitor's browser: Firefox only on Firefox ("Coming soon to Firefox" while the add-on awaits Mozilla), Chrome only on Chromium browsers (Chrome, Brave, Edge, Opera…). Unknown browsers, search engines and the prerendered HTML still show both.

## [1.3.0] - 2026-10-13

### Added

- Firefox visitors are told, under the install buttons, that the Firefox version is being reviewed by Mozilla, instead of the note about Chromium browsers. Other browsers are unchanged, and the note goes away by itself once `firefoxPublished` is `true`.

## [1.2.1] - 2026-10-13

### Changed

- The GitHub and AniList links are back in the footer only: the header keeps to the page navigation and the language menu.

### Fixed

- The Privacy link no longer scrolls the privacy box partly under the sticky header: the section is spaced from the inside, like the others, so it lands at the same distance below the header.

## [1.2.0] - 2026-10-13

### Changed

- Hosting moved from GitHub Pages to Cloudflare Pages: the repository can stay private. The build now runs `npm run verify` before publishing, and branches get preview URLs.
- Short links (`/chrome`, `/firefox`, `/github`, `/privacy`) are now server redirects instead of HTML pages.
- Links to other sites (stores, GitHub, privacy policy) open in a new tab, with `rel="noopener noreferrer"`.

### Added

- Links to the GitHub repository and to the creator's AniList profile in the header (icons only on small screens, with accessible labels) and in the footer.
- `firefoxPublished` setting in `site.config.json`: while the Firefox add-on awaits Mozilla's review, the Firefox button becomes a non-clickable "Coming soon to Firefox" label, `/firefox` leads to the home page, and Chrome stays highlighted even on Firefox.
- Security headers (`nosniff`, referrer policy, permissions policy, no framing) and long-term caching of hashed files.

### Fixed

- Header links now follow the order of the page (How it works before Features), so they no longer jump down then back up.

### Removed

- GitHub Pages deploy workflow and `CNAME` file.

## [1.1.0] - 2026-10-13

### Changed

- Rebuilt the site with Angular 22 (standalone components, signals, zoneless, `OnPush`) and Tailwind CSS 4, prerendered to static HTML for every language. Same content and design as the first version.
- Layered architecture (`domain`, `data`, `core`, `shared`, `layout`, `features`), enforced by `architecture.spec.ts`.
- The M PLUS Rounded 1c font is now served by the site itself instead of Google Fonts: no request to a third party.

### Added

- Unit tests (Vitest): domain rules, translations (same keys as English, no empty text), language service, store buttons, architecture boundaries.
- ESLint with type-aware rules, Prettier, and `npm run verify`.
- CI workflow on `develop`, feature branches and pull requests; the deploy workflow now verifies before publishing.

## [1.0.0] - 2026-10-13

### Added

- First version of the site: static landing page in English, French and German, hero demo of an episode synced at the credits, short links `/chrome`, `/firefox`, `/github`, `/privacy`, GitHub Pages deployment.
