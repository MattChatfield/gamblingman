# The Gambling Man – static site

Two-page static rebuild of https://the-gambling-man.co.uk/ (no CMS, no build step).

```
index.html            Home  (/)
booking/index.html    Contact & booking  (/booking/)
assets/css/styles.css All styles (palette + fonts from the original theme)
assets/js/main.js     Hero slideshow, "today" highlight in opening hours, contact form
assets/fonts/         Self-hosted Rye, Trocchi, Playfair Display (latin, woff2)
assets/img/           Optimised WebP images, SVG icon sprite, logo, favicons
sitemap.xml, robots.txt, site.webmanifest
```

## Preview locally

Paths are root-relative (`/assets/...`), so serve the folder from its root:

```
python3 -m http.server 8000     # then open http://localhost:8000
```

Opening the files directly with `file://` will not load the CSS/images.

## Deploying

Upload the folder contents to the web root of any static host. The contact page
lives at `/booking/` to keep the original site's URL.

## Things to review

- The contact form has no server: it opens the visitor's email app addressed to
  `hello@the-gambling-man.co.uk`. For real form handling, point `action` at a service
  such as Formspree or Netlify Forms.
- Opening hours differ between the original home page and the original contact page;
  each page keeps the hours it had. Confirm which are current.
- Booking links go to Booksy.
