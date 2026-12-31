# carbontwin-lab.github.io

Website of CarbonPortrait (GitHub Pages). Static HTML; the Spanish and Persian pages are written by a small script.

Live at https://carbonportrait.com (set by the `CNAME` file; DNS is on Cloudflare, records "DNS only").

- `index.html`, `cipher.html`, `cbam-ammonia-urea.html`, `ammonia-carbon-footprint.html`, `free-allocation-ammonia.html`, `cbam-calculator.html`: the English pages, edited by hand (lab page, CIPHER method, three guides, CBAM calculator)
- `es/`, `fa/`, `sitemap.xml`: written by the script, never edited by hand
- `BingSiteAuth.xml`: proves to Bing Webmaster Tools that the site is ours; keep it
- `tools/texts.mjs`: Spanish and Persian texts, by `data-i` key; every key needs both
- `tools/pages.mjs`: title, description and preview-picture words of each page
- `tools/build.mjs`: run `node tools/build.mjs` after any change of a page or a text (no packages needed)
- `assets/cbam-data.js`: CBAM prices, default values and benchmarks of the calculator, the same figures as in the app (`src/lib/cbamReference.ts`): change both together, then run the script
- `assets/cbam-calculator.js`: the calculator form
- `tools/og.mjs`: redraws the link-preview pictures in `assets/og/` (needs Playwright)
- `assets/`: stylesheet (light and dark), scroll motion, logo
- `assets/img/*.webp` — renders of the app's own 3D plant model, without labels or data

Public content only: method descriptions, no plant data or results before publication.
