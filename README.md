# SPT — Simple Public Transit

The bilingual website for the SPT public transport app.

## About SPT

The [coverage section](https://spt.fyi/#coverage) lists the areas in the released app and distinguishes reported vehicle positions from estimates. When updating it, check the non-beta `TransportCity.availableCases` in the app repository. Update the English text, Bulgarian translation and default page text together.

## Pages

The static site generator (`scripts/generate-site.mjs`, invoked by `npm run build`) produces **320 crawlable static HTML pages across 17 languages** (`en`, `bg`, `de`, `fr`, `it`, `no`, `fi`, `et`, `da`, `sv`, `nl`, `lt`, `cs`, `ro`, `hr`, `pt`, `el`) into `dist/`:

- **Homepage** (`/`, `/bg/`, `/de/`) — Hero, feature grid, at-a-glance summary, live-data spotlight, multi-city screenshot carousel, visible 20-country coverage matrix, linked 81-area index, and FAQ
- **Guide & comparison pages** (`/offline-europe/`, `/compare/` and `/bg/...`, `/de/...`) — Dedicated offline European transit routing guide and ad-free comparison against Google Maps, Citymapper, Moovit and operator apps
- **Country & area landing pages** (`/<country>/`, `/<country>/<area>/`, `/bg/...`, `/de/...`, plus native local-language pages in `/fr/`, `/it/`, `/no/`, `/fi/`, `/et/`, `/da/`, `/sv/`, `/nl/`, `/lt/`, `/cs/`, `/ro/`, `/hr/`, `/pt/`, `/el/`) — every page has local copy, city screenshots, live vs. timetable details, reciprocal `hreflang`, and JSON-LD (`Organization`, `MobileApplication`, `BreadcrumbList`, `FAQPage`)
- **Core pages** (`/android/`, `/data-sources/`, `/support/`, `/privacy/` and `/bg/...`, `/de/...`, with `.html` 301 redirects in `_redirects`) — generated from the tracked `android.html`, `data-sources.html`, `support.html`, and `privacy.html` source files with `MobileApplication`, `Dataset`, and `FAQPage` JSON-LD
- **SEO artifacts** — `sitemap.xml` (with reciprocal `hreflang` alternates), `robots.txt` (explicitly allowing search and AI crawlers), and `_redirects`

## Content & Assets

- `content/` — Site strings, screenshot registry, structured coverage data for all 20 countries and 81 areas, and native European locale copy (`content/locales/`)
- `templates/` — Shared HTML layout, homepage, country/area pages, and static page wrappers
- `assets/` — Shared stylesheet (`styles.css`) and script (`site.js`)
- `screenshots/` — Optimized WebP + JPEG screenshots across all 20 countries (Prague, Bucharest, Zagreb, Lisbon, Cyprus, Amsterdam, Vilnius, London, Oslo, Helsinki, VR Finland, Vienna, Graz, Innsbruck/Tyrol, Mayrhofen/Zillertal, Berlin, Hesse, Zürich, Geneva, Liechtenstein, Stara Zagora, Blagoevgrad, Pleven, Yambol, Tallinn, Elron Estonia, Dublin, Luxembourg, Copenhagen, and Stockholm)
- `screen1.png` through `screen9.png` (and `.webp`) — Sofia app screenshots
- `icon.png`, `icon-256.png`, `icon-512.png`, `apple-touch-icon.png`, `favicon.ico`, `favicon-32.png` — App icons and favicons

## Reproduce on a new VM

Supported: Linux (x64, arm64) and macOS (arm64, x64). Needs only `git`, `bash`,
`curl` and `tar`.

```bash
git clone git@github.com:nonsense/spt-website.git && cd spt-website
git checkout <commit>   # optional: a saved revision
./scripts/setup
```

`./scripts/setup` installs mise 2026.10.0 when it is missing (checksum
checked), then the tools in `mise.toml` at the versions locked in `mise.lock`
(Node 24.22.1 with its bundled npm), then the npm packages in
`package-lock.json` with `npm ci` (Wrangler 4.152.0). It is safe to run again
and never deploys or changes pins. Then:

```bash
mise exec -- npm run build   # dist/
mise exec -- npm test        # offline tests
```

Pins live in `mise.toml` + `mise.lock` (tools) and `package.json` +
`package-lock.json` (npm). To upgrade, change a pin, then run
`mise lock --platform linux-x64,linux-arm64,macos-arm64,macos-x64` or
`npm install --save-exact`, and commit the lockfiles. Deploying needs a
Cloudflare login with access to the account below; the R2 data in `data/` is
not in Git.

## Deployment

This site is configured for Cloudflare Pages at `https://spt.fyi`.

```bash
./scripts/setup
mise run preview   # draft checkout -> https://draft.spt-fyi.pages.dev
mise run publish   # main or draft checkout -> https://spt.fyi
```

Both commands use the existing `spt-fyi` Pages project on Anton's personal
account (`a6ed391c3a4b8c1152513609be9c5281`). They reject another account,
the wrong checkout and uncommitted tracked changes. Preview always targets
`draft`; production always targets `main`. The build includes only tracked
website assets, never untracked files or `englang.json`.

`mise exec -- node scripts/deploy.mjs --preview --dry-run` checks the target
without building or uploading. The app reads these commands from committed
`englang.json`. Publishing backs up draft first, then deploys it; it does not
move Git `main`. Git state and a saved publish record are not live verification.

Useful scripts:

- `npm run build` — copies deployable static assets into `dist/`
- `npm run preview` — serves the Cloudflare Pages build locally
- `npm run deploy` — deploys only the Pages site
- `npm run deploy:site` — deploys only the Pages site
- `npm run deploy:data` — uploads non-hidden files in `data/` to R2, preserving paths relative to `data/`
- `npm run deploy:all` — uploads `data/` to the `spt-fyi-data` R2 bucket, then deploys the Pages site
- `npm run deploy:preview` — updates the fixed draft Pages alias from the draft checkout

The app's website actions never run `deploy:data` or `deploy:all`. R2 uploads
are a separate operation and need separate approval.

The `spt.fyi` custom domain should be attached to the `spt-fyi` Cloudflare Pages project in Cloudflare. The `data.spt.fyi` custom domain should be attached to the `spt-fyi-data` R2 bucket.
