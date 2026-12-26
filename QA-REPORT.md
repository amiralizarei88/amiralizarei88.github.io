# Final Quality Assurance Report — Amirali Zarei Portfolio & AZ Brand

All tests below were actually executed against the local production build (`npm run build` -> served `dist/` over HTTP on `http://127.0.0.1:4173`) and locally generated brand files. Nothing below is claimed without execution.

## 1. Browser End-to-End Testing (Playwright + Chromium Headless Shell 161)

**Final result: 66 / 66 automated checks passed**, plus 5 additional focused checks in the polish pass (all passed), and **0 browser `pageerror` or `console.error` events** across every test context.

Viewports / contexts tested:

- Desktop `1440×900` (fresh session intro + same-session reload)
- Wide desktop `1920×1080`
- Laptop `1280×800` and `1366×768`
- Tablet `768×1024`
- Mobile touch `390×844` (`isMobile`, `hasTouch`, DPR 2)
- Small phone `360×740`
- `prefers-reduced-motion: reduce` context

Verified behaviors:

- Intro plays on first load of a session; runs Scene 2 path drawing, solidifies into exact polygons, reveals tracked wordmark, enters coordinated flight (`data-intro-state="flying"`), and completes in **~2.9s from DOMContentLoaded**.
- Header monogram lands at the upper-left header position after flight; intro does **not** replay on same-session reload.
- **Skip intro** button works by click and touch; **Escape key** skips intro; **hash deep link** (`/#projects`) skips intro and lands on target; skipping reveals hero typography **in the same frame** (opacity 1, identity transform).
- Self-hosted fonts active: `Inter Tight`, `Instrument Serif` (italic), `IBM Plex Mono`.
- Monochrome portrait loads; hover on desktop and tap on mobile reveal the 6 original physics formulas.
- Sticky navigation smooth-anchors to sections, active indicators update, mobile full-screen menu opens, traps navigation, closes on link click, and has zero horizontal overflow.
- All 4 project cards render exact statuses/tags; **Jarvis has zero `<a>` links inside its card** (no fabricated URL), Ganjifeh links to `https://amiralicollection.wordpress.com/`.
- **Two-page CS50P reader:** shows real CS50 certificate image, official Harvard verification URL, YouTube walkthrough URL (`p3opb0EcqPY`), GitHub link, and capabilities. `Escape` closes and unlocks scroll.
- **Two-page Elements of AI reader:** shows real certificate image and facts, expands all **6 chapters** via accessible accordions, and both paper pages remain equal height (`3136px`) with no grey void when chapters expand.
- **Four-plate scroll-cut scene:** at scroll fractions `0.22`, `0.56`, `0.97` it cuts/parts plates, types `build toward a clean solution` (`build toward a c` mid-type verified) and pins plates in 3D.
- **Writing:** links point exclusively to the two real published essay URLs on `https://amiralizarei88.github.io/...` (zero `#` links). In-site full essay reader shows verbatim sections, conclusion, contents buttons that scroll inside the reading sheet, and next-essay switching.
- **Skills:** contains zero `%` characters, preserves `English — B2 Upper-Intermediate` and `Data Analysis (In Progress)` (and all 10 items).
- **Contact:** preserves `mailto:amirali.zarei.88.ir@gmail.com`, `https://github.com/amiralizarei88`, exact copyright `© 2026 Amirali Zarei. Built with precision.`, Copy Email feedback, and Replay Intro button.
- **In-site brand downloads:** clicking *Monogram SVG (black)* downloads a real vector SVG file (`<path>`, no `<image>`); clicking *Transparent PNG (2048px)* downloads a verified PNG (`2048×1625` px via Sharp metadata read).
- Global DOM scan: **0** anchors with `href="#"`, `href=""`, or missing `href` across the entire page.
- Horizontal overflow: **0 px** (`scrollWidth === innerWidth`) checked at hero, all sections on mobile, reduced-motion, and 1920/1280/768/360 viewports.
- Hero headline and portrait do not overlap at 1920px and 1280px.
- Built-in files served from `dist/` all return HTTP 200: `/brand/az-brand-assets.zip`, `/brand/AZ-Brand-Guidelines.pdf`, `/favicon.ico`, and all 4 original subpage HTMLs (plus images verified inside `/projects/python-cs50.html`).
- Monogram SVG visually checked at `16, 24, 32, 48, 64, 128, 256 px` in Chromium in both pure black on light and reversed on `#0B0B0D`.

## 2. Brand Artwork & Format Verification

- **Guidelines PDF (`AZ-Brand-Guidelines.pdf`):** 10 pages rendered to PNG via Mozilla **PDF.js** and visually inspected page by page; typography and monograms are vector paths/outlines (plus Base-14 vector text).
- **All 12 logo PDFs (`brand/pdf/`):** parsed by PDF.js (`getOperatorList()` + `render()`) and verified to render non-blank artwork.
- **All 12 EPS files (`brand/eps/`):** PostScript operand-stack depth verified (zero stack underflows) and drawn with a PostScript interpreter onto `@napi-rs/canvas` and inspected visually.
- **Logo SVGs (23 in `brand/svg/` + 6 canonical in `brand/logo/`):** programmatically verified to contain **zero `<image>` tags, zero base64 raster data URIs, zero gradients, zero filters**. All geometry is closed `<path>` polygons (and cubic Bézier outlines for wordmarks in lockups).
- **Transparent PNGs:** verified to carry an alpha channel; **WebP** exported lossless with alpha.
- **Favicon `favicon.ico`:** verified real ICO header (`type=1`, `count=3`) containing 16px, 32px, and 48px PNG entries at valid byte offsets.
- **ZIP integrity & checksums:** `unzip -t` reported *No errors detected*; extracted archive passed `sha256sum -c SHA256SUMS.txt` for **all 116 files**; contains all required folders (`logo`, `svg`, `png`, `webp`, `pdf`, `eps`, `source`, `favicon`, `guidelines`, `previews`, `mockups`).
- **TypeScript & production build:** `npx tsc --noEmit` exits clean; `npm run build` succeeds (`dist/index.html` ~537 KB, ~227 KB gzip including inlined fonts and images).

## 3. External Link Reachability (tested via curl / web fetch from sandbox)

- HTTP **200**: both project URLs on `amiralizarei88.github.io`, both essay URLs on `amiralizarei88.github.io`, Ganjifeh WordPress (`amiralicollection.wordpress.com`), GitHub (`github.com/amiralizarei88`), and Harvard CS50 official certificate verification (`cs50.harvard.edu/certificates/e45550ea-...`).
- `https://www.youtube.com/watch?v=p3opb0EcqPY` returned **HTTP 429** to automated `curl` (bot rate limiting). URL is constructed from the exact YouTube embed ID (`https://www.youtube.com/embed/p3opb0EcqPY`) in the original repository.
- `https://certificates.mooc.fi/validate/nsz1j2gvcn` did not respond to automated fetch from this sandbox (`000` via curl, fetch service error). The exact URL is preserved verbatim from the live site's detail page and matches the URL printed at the bottom of Amirali's actual Elements of AI certificate image. We intentionally kept the original authentic link rather than inventing a replacement.

## 4. Items Intentionally Not Fabricated

- No Adobe Illustrator `.ai` binaries: no genuine Illustrator exporter is present here. Provided layered/live-text/vector-path **SVG**, **vector PDF**, and **EPS** masters (open natively in Illustrator and Save As `.ai`), explained in guidelines and READMEs.
- No Google Drive / Dropbox / OneDrive URLs: no cloud storage integration was authorized in this environment, so delivery is via the project ZIP in `deliverables/` and its static-served `/brand/az-brand-assets.zip` path.
