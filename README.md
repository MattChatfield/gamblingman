# The Gambling Man – static site

Two-page static rebuild of https://the-gambling-man.co.uk/ (no CMS, no build step).

```
index.html            Home  (/)
booking/index.html    Contact & booking  (/booking/)
assets/css/styles.css All styles (palette + fonts from the original theme)
assets/js/main.js     Hero slideshow, "today" highlight in opening hours
assets/fonts/         Self-hosted Rye, Trocchi, Playfair Display (latin, woff2)
assets/img/           Optimised WebP images, SVG icon sprite, logo, favicons
favicon.ico           Multi-size (16/32/48) icon at the site root for crawlers/old browsers
sitemap.xml, robots.txt, site.webmanifest
```

Icons (a gold spade on the brand's near-black `#090708`) live in `assets/img/`:
`favicon.svg`, `favicon-32.png`, `favicon-48.png`, `apple-touch-icon.png`,
`icon-192.png`, `icon-512.png` and `icon-maskable-512.png` (extra padding for Android's
adaptive icon mask).

## Preview locally

Paths are document-relative (`assets/...` on the home page, `../assets/...` on
`/booking/`), so the site works from a domain root or a sub-path such as
GitHub Pages (`/gamblingman/`). To preview locally, serve the folder:

```
python3 -m http.server 8000     # then open http://localhost:8000
```

Opening the files directly with `file://` will not load the CSS/images.

## Deploying

Upload the folder contents to any static host (web root or sub-path). The contact page
lives at `/booking/` to keep the original site's URL.

## Things to review

- Opening hours are confirmed by the owner (Mon 10–6, Tue 10–4, Wed 10–6, Thu/Fri 9–7,
  Sat 9–5, Sun closed). They appear in both pages' bodies and footers and in the JSON-LD
  on both pages; update all of them together if they change.
- Booking links go to Booksy.
- No email on the site, no contact form
