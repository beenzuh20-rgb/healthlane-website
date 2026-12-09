# Healthlane Medical Centre Website

A responsive, lightweight static website for Healthlane Medical Centre in Kalulushi and Chambishi, Zambia.

## Project structure

- `index.html` — Home and hero
- `about.html` — Vision, mission and core values
- `services.html` — All medical service cards
- `affiliates.html` — Affiliate organisations
- `contact.html` — Contact details, map and appointment enquiry

All pages share `css/style.css` and `js/main.js`, with page-based active navigation and a working mobile menu.

## Run locally

Open `index.html` directly in a browser, or serve the folder with a local static server:

```powershell
cd "C:\Users\Administrator\Desktop\HealthLane"
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## WhatsApp configuration

The verified clinic number is configured in `js/main.js` under `HEALTHLANE_CONFIG.whatsappNumber`. Update only this value if the management-approved number changes.

## Deploy

Upload the complete project folder to a static host such as Netlify, GitHub Pages, Cloudflare Pages or conventional shared hosting. No build process or server-side configuration is required.

## Information to confirm

- Management should approve the supplied clinic photograph and preferred location pin.
- Affiliate logo files were not supplied, so the affiliate section uses clean text-based brand treatments.
- No opening hours, doctor names, qualifications or appointment availability were invented.
