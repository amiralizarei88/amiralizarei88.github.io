# AZ Portfolio — Standalone Page Redesign Patch

This update completes the four standalone pages that were still using the previous navy/cyan visual system:

- `projects/python-cs50.html`
- `projects/elements-of-ai.html`
- `essays/circuits-to-systems.html`
- `essays/ai-systems-intersection.html`

## What changed

- Unified all four pages with the AZ dark editorial visual system used by the redesigned homepage.
- Added a consistent AZ wordmark header and context-aware return navigation.
- Added a thin reading/scroll progress indicator.
- Added restrained scroll-reveal motion with `prefers-reduced-motion` support.
- Added a shared responsive stylesheet and locally hosted font files (no Google Fonts dependency).
- Improved mobile typography, metadata grids, chapter accordions, formulas, certificate frames, and article reading layouts.
- Preserved the original text/content in all four main page bodies. Their normalized main-content text was compared against the original ZIP and matched exactly.
- Copied the updated public assets into `dist/` so the supplied production folder includes the new styles and fonts.

## Files added

- `public/brand-pages.css`
- `public/brand-fonts/*.woff2`
- `public/az-mark-white.svg`

## Verification

- Confirmed all four pages parse and contain the expected page shell, shared stylesheet, header, and footer.
- Confirmed the Elements of AI page retains all 6 chapters and all 12 reflection quote blocks.
- Confirmed all four original main-content text bodies remain unchanged.
- A fresh Vite build could not be run in this environment because the npm dependency installation could not complete (registry package unavailable). The supplied existing `dist/index.html` was retained, and the updated `public/` files were copied into `dist/`.
