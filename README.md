# Bammdigital website

Static site, served by GitHub Pages from the root of `main` at bammdigital.co.uk. There is no build step: edit the files, merge to `main`, and Pages redeploys.

- `index.html`: the homepage, with its styles and scripts inline
- `404.html`: shown for any address that doesn't exist, including pages from the old site
- `assets/three.min.js`: three.js r160 (MIT licence), used for the 3D scene
- `assets/share.jpg`: the image shown when the link is shared
- `guides/`: the blog. One folder per post, each with its own `share.jpg`
- `assets/guides.css`: shared by every guide
- `stock-check/`: the weekly stock and purchase check. A reader gives an email address and gets the PDF
- `dependency-list/` and `pay-sheet/`: the same for two more templates
- `your-templates/`: every template with a download button. The Jotform email links here. Search engines are asked not to list it
- `assets/template.css`, `assets/template.js`: shared by every template page
- `CNAME`: the custom domain. Don't delete it

To preview locally, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Template pages

Every template page posts to one form, "Blog templates" (263552386698070), in the Bammdigital Jotform account. It stores the address and which template was asked for, then sends one email that links to `/your-templates/`. After sending, the reader sees Jotform's own page, so a human check or an error is never hidden. The email is the same for every template, so nobody can use the form to send their own text or links from Bammdigital.

To add a template: copy `stock-check/` to a new folder, change the wording, the PDF, `preview.jpg` and the `q6_template` value, then add the template to `your-templates/index.html`. Jotform doesn't need to change.

## Guides

To add a guide: copy a folder in `guides/`, then change the wording, the picture, the sheet, the "Read next" link and the `<head>` tags, and add a panel to `guides/index.html`. Pictures are SVGs built from 10-unit squares on a 12-unit grid, like the logo. Guides carry no dates. Only the fish story names its author; the others say "a consultant at Bammdigital".
