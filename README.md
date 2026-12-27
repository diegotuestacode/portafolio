# Diego Tuesta — Portfolio

Personal portfolio of Diego Tuesta (Software Engineer · Frontend · Mobile · Full-Stack).
Live site: https://projects-diego-tuesta.netlify.app/

It is a static single page written in plain HTML, CSS and JavaScript. There is no framework and no build step.

## Structure

```
index.html              Page content (English)
assets/css/style.css    Styles (dark/light theme, responsive)
assets/js/main.js       Theme toggle, menu, animations, contact form
assets/js/i18n.js       English/Spanish switch (shared by the portfolio and the CV)
assets/js/i18n-es.js    Spanish text for index.html
assets/js/particles.json
assets/js/vendor/       particles.js, typed.js and EmailJS (v3), served locally
assets/img/             Photo and project screenshots (WebP)
cv/index.html           Printable CV, served at /cv/
cv/cv.css               CV styles (screen + print for A4/Letter)
cv/cv-es.js             Spanish text for the CV
cv/Diego-Tuesta-CV.pdf     PDF export of the CV in English
cv/Diego-Tuesta-CV-ES.pdf  PDF export of the CV in Spanish
```

## Run locally

Any static file server works. With Python (preinstalled on macOS):

```bash
cd portafolio
python3 -m http.server 5500
```

Then open http://localhost:5500.

Opening `index.html` directly from disk also mostly works, but the particles background
is loaded with `fetch`, which browsers block on `file://` URLs, so a local server is recommended.

## CV

The CV lives in `cv/index.html` (English) and `cv/cv-es.js` (Spanish). After editing it,
regenerate both PDFs so they stay in sync:

1. Run the local server and open http://localhost:5500/cv/?lang=en in Chrome.
2. Print (Cmd+P) → Destination "Save as PDF", Paper size A4, Margins Default,
   Headers and footers off, Background graphics on.
3. Save it over `cv/Diego-Tuesta-CV.pdf`.
4. Repeat with http://localhost:5500/cv/?lang=es and save it over `cv/Diego-Tuesta-CV-ES.pdf`.

Each PDF should stay at 2 pages.

## Languages (English / Spanish)

English is written directly in the HTML. Every translatable element has a `data-i18n="key"`
attribute (its content is replaced), and translatable attributes are listed in
`data-i18n-attr="attribute:key"` (for example `placeholder:form.email.ph` or `href:cv.pdfHref`).
The Spanish text for each key is in `assets/js/i18n-es.js` (portfolio) and `cv/cv-es.js` (CV);
messages built in JavaScript use `I18N.t('js.…', 'English fallback')` in `main.js`.

The language is picked in this order: a `?lang=en` / `?lang=es` URL parameter, the visitor's
last choice (saved in `localStorage`), then the browser language (`es*` shows Spanish, anything
else English). A small script in each page's `<head>` sets it before the page paints, so there
is no flash of the wrong language. Elements with a key missing from the Spanish file keep their
English text and get a `data-i18n-missing` attribute, which makes gaps easy to find.

To change a text, edit the English in the HTML and the same key in the Spanish file.
To add a new one, give the element a new `data-i18n` key and add that key to the Spanish file.

## Contact form

The form sends messages through [EmailJS](https://www.emailjs.com/) from the browser.
The public key, service ID and template ID are at the top of `assets/js/main.js`.
The template expects the fields `email_name`, `email_email`, `email_subject` and `email_message`.

## Deploy (Netlify)

The site is hosted on Netlify with no build command and the repository root as the publish directory.

- **Git-based deploys:** if the Netlify site is linked to this GitHub repository, merging into `main`
  publishes automatically.
- **Manual deploy with the Netlify CLI:**

  ```bash
  npm install -g netlify-cli
  netlify login
  netlify link          # once, choose the existing site
  netlify deploy --dir . # draft URL to review
  netlify deploy --dir . --prod
  ```

## Updating content

Edit the text in `index.html` and its Spanish version in `assets/js/i18n-es.js`. To add a project screenshot, export it as WebP
(around 1200px wide for desktop, 360px for mobile) into `assets/img/` and reference it
from a new `<article class="project">` block.
