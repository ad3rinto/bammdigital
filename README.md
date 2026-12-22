# Bammdigital website

Static site, served by GitHub Pages from the root of `main` at bammdigital.co.uk. There is no build step: edit the files, merge to `main`, and Pages redeploys.

- `index.html`: the homepage, with its styles and scripts inline
- `404.html`: shown for any address that doesn't exist, including pages from the old site
- `assets/three.min.js`: three.js r160 (MIT licence), used for the 3D scene
- `assets/share.jpg`: the image shown when the link is shared
- `stock-check/`: the weekly stock and purchase check. A reader gives an email address and gets the PDF
- `assets/template.css`, `assets/template.js`: shared by every template page
- `CNAME`: the custom domain. Don't delete it

To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Template pages

Each form posts to its own form in the Bammdigital Jotform account, which stores the address and emails the PDF link. To add a template: make a Jotform form with the same questions, copy `stock-check/` to a new folder, then change the wording, the PDF, `preview.jpg`, the form number (three places, plus the comment) and the field names.
