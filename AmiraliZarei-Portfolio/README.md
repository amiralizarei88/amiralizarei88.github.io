# Amirali Zarei — Personal Brand & Portfolio

Cinematic, architectural portfolio for **Amirali Zarei** built around a custom, original geometric **AZ monogram**, with complete brand identity deliverables and preserved content from **https://amiralizarei88.github.io/**.

## Stack & Structure

- **Stack:** React 19, TypeScript, Vite 7, Tailwind CSS v4, native SVG geometry, CSS keyframes, WAAPI and passive rAF scroll effects. **Zero additional runtime animation libraries were added to `package.json`** — motion is GPU-transform and opacity based.
- **Build:** `npm run build` uses the existing `vite-plugin-singlefile` setup, producing `dist/index.html` with self-hosted Inter Tight, Instrument Serif, and IBM Plex Mono fonts inlined, plus original full-color portrait and optimized certificate previews inlined for instant, reliable rendering.
- **Original subpages preserved in `dist/`:** Everything in `public/` is copied to `dist/` on build, so the original published detail pages, essays, images, and SEO/machine-readable files remain available at their exact canonical GitHub Pages paths:
  - `/projects/python-cs50.html`
  - `/projects/elements-of-ai.html`
  - `/essays/circuits-to-systems.html`
  - `/essays/ai-systems-intersection.html`
  - `/certificate.jpg`, `/certificate-ai.png`, `/profile.jpg`
  - `/llms.txt`, `/robots.txt`, `/sitemap.xml`

## Content Integrity

All biography text, the `12th Grade — Math & Physics Track` label, the `High School Student & Aspiring Industrial Engineer` role, all 4 projects (Python CS50P, Jarvis, Elements of AI, Ganjifeh Card Collection), statuses and tags, certificate IDs and dates, all six Elements of AI chapters and twelve reflection quotes, both full essays, all skill groups (`Technical`, `Core Competencies`, `Languages` including `English — B2 Upper-Intermediate`), email, GitHub, portrait physics formulas, and copyright line were taken **verbatim** from the audited live repository. No invented degrees, employment, dates, links, percentages, or Jarvis URL were added.

See **`AUDIT.md`** for the full audit and pre-change backup instructions.

## Brand Identity — The AZ Monogram

The symbol combines six closed filled vector polygons on a 100u cap grid with one uniform 10u perpendicular bar module:

- **A** establishes the triangular silhouette.
- **Z** shares A's cap line as a continuous horizontal lintel and sweeps diagonally back across A's right leg to the baseline.
- The intersection forms three clean negative-space counters (A counter, shared Z counter, and a lower delta).
- **10u clear space** (one bar module) on all sides; monochromatic (`#000000` / `#0B0B0D` on light, `#FFFFFF` / `#F3F3F0` on dark). Electric blue (`#4D7CFE`) is used only as a UI signal accent — never inside the logo.

### Brand Deliverables & Accessible Locations

- **Full original ZIP archive (all editable vector and raster exports, fonts, licenses, scripts):**
  - Stored in the project deliverables folder: `deliverables/AMIRALI-ZAREI-AZ-Brand-Package.zip`
  - Per owner request, **brand downloads and brand-package links are NOT displayed on the main website**, and `public/brand` is not shipped in `dist/`. Direct external download links for the brand ZIP and the complete project ZIP are provided separately in the delivery message.
- **Brand Guidelines PDF (10 pages, 100% vector):** `brand/guidelines/AZ-Brand-Guidelines.pdf` (also packed inside the brand ZIP).
- **Organized `/brand/` tree:** `logo/`, `svg/` (23 variant SVGs, pure paths), `png/` (transparent high-res), `webp/` (lossless alpha), `pdf/` (12 vector PDFs), `eps/` (12 vector EPS files), `favicon/` (adaptive SVG, real multi-size ICO, PNGs), `source/` (layered master SVG, live-text masters, geometry JSON, generator scripts, OFL fonts & licenses), `guidelines/`, `previews/` (clean boards), `mockups/` (separate presentation mockups only).
- **No cloud upload claimed:** No authorized cloud storage integration was available, so no Google Drive/Dropbox link was fabricated. Delivery is via the local ZIP deliverable above and its static-served path.

### Illustrator `.ai` Note

Every logo asset is genuine editable vector artwork (verified to contain zero `<image>` embeds, gradients, or filters). Adobe Illustrator's proprietary `.ai` binary format is not fabricated because no Illustrator exporter exists in this environment; open any `.svg`, `.pdf`, or `.eps` master directly in Illustrator and **File → Save As → .ai**.

### Rebuilding the Brand Package

All brand outputs derive from one geometry source (`brand/source/geometry.mjs`):

```bash
npm install --no-save sharp opentype.js
node brand/source/build-brand.mjs
```

This regenerates `brand/`, `deliverables/AMIRALI-ZAREI-AZ-Brand-Package.zip`, website favicons in `public/` (favicon only), and `src/data/brandGeometry.ts` (used by the React site). Brand downloads are never placed in `public/`.

## Development & GitHub Pages Deployment

```bash
npm install
npm run dev        # local dev server
npm run build      # production build into dist/
npm run preview    # preview production build
```

**GitHub Pages (`https://amiralizarei88.github.io/`):**
- A ready workflow is included at **`.github/workflows/deploy.yml`** (builds with `npm ci && npm run build` and deploys `dist/` via official `actions/deploy-pages`).
- In the repository **Settings → Pages**, choose **GitHub Actions** as the source.
- Asset paths in the app are relative (`./brand/...`, inline imports), so root hosting on `amiralizarei88.github.io` works without changing `base` in `vite.config.ts`.
- Because `public/` holds all original subpages, essays, certificates, `llms.txt`, `robots.txt` and `sitemap.xml`, deploying `dist/` **will not break any existing canonical URL**.

## Backups

- Pre-redesign local Git checkpoint recorded during development: `8b5aed1`.
- Audited live repository snapshot archived on disk at **`.audit/live-original/`** (live commit `9e6fd5ca64545b677ca7f98c79d30eaa8888cf0d`), plus the upstream GitHub repository itself.

## Accessibility, Motion & Reduced Motion

- The 2–3 second introduction plays **once per browser session** (skipped for deep links, `sessionStorage` seen flag, or `prefers-reduced-motion: reduce`).
- **Skip intro** button is visible from frame one, and `Escape` also skips it. Skipping reveals hero typography immediately.
- Reduced motion disables smooth scroll, custom cursor, 3D tilts, long pinned scroll scenes, and reveals content statically.
- Dialogs and mobile menus lock body scroll, trap focus, close on `Escape`, and restore focus on close.
