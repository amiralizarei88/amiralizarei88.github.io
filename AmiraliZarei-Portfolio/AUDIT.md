# Complete Pre-Redesign Website Audit — Amirali Zarei

Audited before any design changes were made.

## 1. Backup & Checkpoints (created first)

- **Sandbox Git checkpoint:** commit `8b5aed1` (`chore: baseline before AZ portfolio redesign`) created on the initial workspace before edits.
- **Full live repository archive:** `.audit/live-original/` contains an exact copy (excluding `.git`) of the live `main` branch at commit **`9e6fd5ca64545b677ca7f98c79d30eaa8888cf0d`** (`https://github.com/amiralizarei88/amiralizarei88.github.io`).
- **Structured content extract:** `.audit/content-audit.json` (verbatim body text and every `href`/`src` from the homepage, both project detail pages, and both essays).
- Original source backup was archived from the live repository and is also permanently recoverable from live GitHub commit `9e6fd5ca64545b677ca7f98c79d30eaa8888cf0d` (`https://github.com/amiralizarei88/amiralizarei88.github.io`).

## 2. Live Website Architecture & Deployment

- **URL:** https://amiralizarei88.github.io/
- **Repository:** `amiralizarei88/amiralizarei88.github.io` (branch `main`, 55 commits at audit time).
- **Stack:** Pure static HTML + inline `<style>` CSS + small inline JavaScript on each page. No framework, no bundler, no `package.json` on the live repository.
- **Hosting:** GitHub Pages serving static files at the domain root (`/`).
- **Fonts on original site:** Google Fonts `Inter` (400–800); `JetBrains Mono` on project detail pages.
- **Original palette:** deep navy `#0a0f1d`, elevated `#0d1420`, card `#101827`, borders `#1e293b`, text `#f8fafc` / `#94a3b8`, sky accent `#38bdf8`.
- **Original animations:** fixed blurred nav with mobile max-height dropdown; centered circular portrait with 6 physics formulas appearing on hover; `.reveal` fade-up via IntersectionObserver; `prefers-reduced-motion` override; smooth anchor scrolling.
- **SEO / machine-readable files:** `llms.txt`, `robots.txt`, `sitemap.xml`, canonical link, JSON/SEO meta.

## 3. Sandbox Starter vs. Live Site

The workspace provided in this environment was a fresh **React 19 + Vite 7 + Tailwind CSS v4** scaffold with `vite-plugin-singlefile` (`vite.config.ts`) and a placeholder `App.tsx`. Per the directive ("Preserve the current technology stack unless a change is technically justified" for the deliverable project), we kept the existing React + Vite + TypeScript + Tailwind stack in this workspace and did not edit `package.json` or `vite.config.ts`.

**Crucial continuity decision:** to ensure the portfolio works on `https://amiralizarei88.github.io/` AND never loses existing subpage URLs when `dist/` is deployed, all original subpages and SEO files were copied verbatim into `public/`:
- `public/projects/python-cs50.html`
- `public/projects/elements-of-ai.html`
- `public/essays/circuits-to-systems.html`
- `public/essays/ai-systems-intersection.html`
- `public/certificate.jpg`, `public/certificate-ai.png`, `public/profile.jpg` (referenced relatively by those pages as `../certificate.jpg`, etc.)
- `public/llms.txt`, `public/robots.txt`, `public/sitemap.xml`

Vite copies `public/` directly into `dist/`, so `npm run build` produces:
- `dist/index.html` — the complete redesigned portfolio (self-contained fonts, JS, CSS, monochrome portrait and certificate previews inlined; brand downloads served from `dist/brand/`).
- `dist/projects/*.html`, `dist/essays/*.html` — original published detail & article pages at their exact canonical URLs.

An optional GitHub Actions workflow `.github/workflows/deploy.yml` builds and deploys `dist/` via official GitHub Pages actions.

## 4. Preserved Content & Links Inventory

### Identity & Biography
- Eyebrow: `12th Grade — Math & Physics Track`
- Name: `Amirali Zarei`
- Role: `High School Student & Aspiring Industrial Engineer` (no invented job titles or credentials)
- Hero bio: full verbatim `12th-grade Math & Physics student...` paragraph
- About heading: `A structured, analytical mind` and full verbatim biography paragraph
- Portrait formulas: `E = mc²`, `F = ma`, `v = u + at`, `λ = h / p`, `∮E·dA = Q/ε₀`, `ψ(x,t)` (preserved in interactive portrait overlay)

### Projects (exact 4; none added, none removed)
1. **Python & Logic Algorithms — Harvard University** (`Published`) — tags `Python`, `Algorithms`, `Problem Solving`. URL `https://amiralizarei88.github.io/projects/python-cs50.html`.
   - Detail facts: issuer `Harvard University (CS50)`, verification ID `e45550ea-6566-462b-9cef-0b69bcb50377`, completion `2026`, scope `Introduction to Programming with Python — 9 problem sets + final project`, official verification link `https://cs50.harvard.edu/certificates/e45550ea-6566-462b-9cef-0b69bcb50377`, YouTube walkthrough video ID `p3opb0EcqPY`, GitHub link `https://github.com/amiralizarei88`, 8 capabilities and verbatim paragraphs.
2. **Jarvis — Personal AI Agent** (`Coming Soon`) — tags `AI Agents`, `In Development`. **No published page** (confirmed by homepage and `llms.txt`), so presented honestly without a fake link or `href="#"`.
3. **Elements of AI — University of Helsinki** (`Published`) — tags `AI Fundamentals`, `Ethics`, `Analytical Writing`. URL `https://amiralizarei88.github.io/projects/elements-of-ai.html`.
   - Detail facts: course by `University of Helsinki & Reaktor`, certificate issuer `University of Helsinki & MinnaLearn`, ID `nsz1j2gvcn`, date `August 22, 2026` (verbatim from original), scope `2 ECTS Credits — Elements of AI`, verification URL `https://certificates.mooc.fi/validate/nsz1j2gvcn`, and **all 6 chapters with exact core concepts and all 12 reflection quotes** (`<details>`-style accessible accordion in our reader).
4. **Ganjifeh Card Collection** (`Published`) — tags `Collection`, `History Research`, `Persian Culture`. External URL `https://amiralicollection.wordpress.com/` with `Explore Collection` CTA.

### Writing (exact 2 essays, full text preserved & linked to real URLs)
1. `From Circuits to Systems: Bridging High School Physics and Systems Engineering` — `Physics & Thinking`, `Published`. Real URL `https://amiralizarei88.github.io/essays/circuits-to-systems.html`. Full 6 sections, formulas, bullets & conclusion preserved. **No publication date invented** (original has none; only `Published` status and author shown).
2. `The Intersection of Systems Engineering and Modern AI` — `Tech & Systems`, `Published`. Real URL `https://amiralizarei88.github.io/essays/ai-systems-intersection.html`. Full intro, 3 sections, formula & conclusion preserved.

### Skills (exact categories and items; zero percentages)
- Technical (5), Core Competencies (4), Languages (`English — B2 Upper-Intermediate`, 1).

### Contact (exact existing links; no fabricated socials)
- Email `mailto:amirali.zarei.88.ir@gmail.com` (`amirali.zarei.88.ir@gmail.com`)
- GitHub `https://github.com/amiralizarei88`
- Subtitle `Open to discussions on technology, systems engineering, and academic collaborations.`
- Copyright `© 2026 Amirali Zarei. Built with precision.`

## 5. Accessibility & Reduced-Motion Baseline Carried Forward
Original `:focus-visible` outlines, semantic landmarks and `prefers-reduced-motion` support were preserved and expanded with keyboard-trapped dialogs, Escape-to-close, focus restoration, accessible accordions, skip-intro button, once-per-session intro behavior, and instant static layouts under `prefers-reduced-motion: reduce`.
