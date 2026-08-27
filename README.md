# soula.ge

Personal site for Sandro Suladze — Delivery Manager at Exadel, AI SDLC builder.

Hand-built static HTML/CSS/JS. No build step, no framework, no dependencies.
Deployed via Coolify → Caddy → Let's Encrypt. Push to `main` re-deploys.

## Structure

- `index.html` — single-page resume.
- `styles.css`, `script.js` — hand-written, no framework.
- `themes.css` — three alternate palettes/type pairings (Graphite, Bone, Slate)
  applied via `data-theme` on `<html>`; visitor picks one from the switcher and
  it persists in `localStorage`. No attribute = the original cream monograph.
- Print stylesheet lives at the end of `styles.css`; the Export PDF button just
  calls `window.print()`.
- `Profile.pdf` — downloadable CV.
- SEO companions: `sitemap.xml`, `robots.txt`, `llms.txt`, `site.webmanifest`.
- Image sources: `og.svg` (1200×630 social card), `favicon-source.svg`.
- Generated rasters: `og.png`, `apple-touch-icon.png`, `favicon-32x32.png`.

## Regenerating images

Both PNGs are rendered from their SVG sources via headless Chrome:

```bash
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
  --headless=new --disable-gpu --no-sandbox --hide-scrollbars \
  --window-size=1200,630 --screenshot=og.png \
  "file://$PWD/og.svg"
```

(Swap `--window-size` to `180,180` and `32,32` for the favicon variants,
sourced from `favicon-source.svg`.)

## Sections

`/01 about` · `/02 principles` · `/03 career` · `/04 stack` · `/05 ai lab` · `/06 contact`
