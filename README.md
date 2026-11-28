# Spanora

A single-page portfolio for an online Spanish tutoring institution. Built with plain HTML, CSS and classic JavaScript; there is no build step, framework, package manager or third-party network request.

## Preview

Open `index.html` directly, or serve this directory over HTTP:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Editing the site

- **Programs, fees, FAQs, teacher details, testimonials, intro translation and contact details:** edit `js/content.js`. Store the WhatsApp number as international digits without `+` or spaces. Page structure, section headings and layout live in `index.html`.
- **Teacher details:** update the name, photo and credentials in `js/content.js`; the bio is optional.
- **LCP fees and hours:** edit the `sublevels` arrays for A1, A2, B1 and B2. Each sublevel has its own `price` and `hours`; the site groups them into four collapsible level sections.
- **Testimonials:** each item has a Spanish `quote` and English `translation`. The torch reveal is implemented in `js/testimonial-lens.js` and styled in `css/components.css`.
- **Brand mark:** `assets/logo.svg` is the flamingo "S" icon, used as the SVG favicon; the animated hero illustration is an inline copy of it in `index.html`, so update both when the artwork changes. `assets/logo-header.svg` (bird "S" + "panora", no tagline) is the header logo. `assets/wordmark-es.svg` is the text-only hero title with the Spanish tagline; `assets/logo-en.svg` (footer) and `assets/logo-es.svg` are the full logos with the bird as the "S"; their text is outlined Playfair Display, so they render identically without web fonts. Concept explorations live in `branding/index.html`. Regenerate `favicon-32.png`, `apple-touch-icon.png` and `og-image.png` from their SVG sources when the artwork changes.
- **Colors and layout:** edit `css/tokens.css` for brand colors, then the relevant CSS component file.
- **Intro scratch reveal:** the canvas erases the Spanish cover with a soft torch brush, revealing English underneath. Edit `config.revealThreshold` in `js/content.js` to adjust the completion threshold; the effect lives in `js/intro-lens.js` and `css/intro-lens.css`.

## Before launch

- Replace the temporary LCP prices and course hours with the final values, and confirm the currency.
- Have the teacher review and approve the English testimonial translations.
- Confirm the contact details and FAQ wording.
- Replace the branded Open Graph preview with the final approved social-sharing image if needed.
- Have the teacher review the draft English intro translation.
- DNS for `spanora.info` must point to GitHub Pages, and HTTPS must be enabled in repository Pages settings.

## GitHub Pages

The root directory is ready to publish from the `main` branch in the repository's Pages settings. `.nojekyll` keeps the static asset directories available as-is. `CNAME`, canonical metadata, Open Graph URLs, `robots.txt`, and `sitemap.xml` are configured for `spanora.info`. Point the domain's DNS to GitHub Pages and enable HTTPS in repository Pages settings. The only external resource is Google Fonts (Playfair Display, Lora and DM Sans, loaded in `index.html`); there are no external scripts, images or libraries.
