# Diego Tuesta — Portfolio

Personal portfolio of Diego Tuesta (Software Engineer · Frontend · Mobile · Full-Stack).
Live site: https://projects-diego-tuesta.netlify.app/

It is a static single page written in plain HTML, CSS and JavaScript. There is no framework and no build step.

## Structure

```
index.html              Page content (English)
assets/css/style.css    Styles (dark/light theme, responsive)
assets/js/main.js       Theme toggle, menu, animations, contact form
assets/js/particles.json
assets/js/vendor/       particles.js, typed.js and EmailJS (v3), served locally
assets/img/             Photo and project screenshots (WebP)
cv/index.html           Printable CV, served at /cv/
cv/cv.css               CV styles (screen + print for A4/Letter)
cv/Diego-Tuesta-CV.pdf  PDF export of the CV (linked from the CV page and the portfolio)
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

The CV lives in `cv/index.html`. After editing it, regenerate the PDF so both stay in sync:

1. Run the local server and open http://localhost:5500/cv/ in Chrome.
2. Print (Cmd+P) → Destination "Save as PDF", Paper size A4, Margins Default,
   Headers and footers off, Background graphics on.
3. Save it over `cv/Diego-Tuesta-CV.pdf`.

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

Edit the text in `index.html`. To add a project screenshot, export it as WebP
(around 1200px wide for desktop, 360px for mobile) into `assets/img/` and reference it
from a new `<article class="project">` block.
