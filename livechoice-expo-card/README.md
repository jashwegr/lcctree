# Live Choice Consultancy – Digital Visiting Card

Static, mobile-first site. No build step.

## Run locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` in this folder.

## Deploy (free)
Drag the whole folder onto Netlify Drop, or push to GitHub Pages / Cloudflare Pages / Vercel.
A subdomain such as `expo.livechoice.in` works well.

## QR code
Generate a QR for the final live URL, then test the scan on both Android and iPhone before printing.

## To customise
- Replace `assets/images/lc-logo.svg` with the official LC logo (same filename, or update the paths in `index.html` and `manifest.json`).
- Optional: add `assets/images/og-image.jpg` (1200x630) and an `og:image` meta tag for a rich WhatsApp link preview.
- Colors live in `:root` at the top of `css/style.css`.
- WhatsApp number is set in `js/main.js` (`WA_NUMBER`) and in the two `wa.me` links in `index.html`.
