# India's Clay Pit Website

A fast, clean, mobile first site ready for GitHub Pages.

## Quick start
1. Replace placeholder details in `config.json` and `menu.json`.
2. Replace images in `assets/` with real photos.
3. In `index.html` change the event form email: search for `owner@example.com` and replace with your email or a FormSubmit address.
4. Push to a GitHub repo and enable GitHub Pages on the `main` branch or `/docs` folder.

## Structure
- `index.html` single page with sections for menu, order, events, gallery and visit.
- `menu.json` editable menu displayed by `menu.js`.
- `config.json` hours, address, phone and ordering links.
- `service-worker.js` for basic offline caching.
- `manifest.json` allows Add to Home Screen on phones.
- `icons/` and `assets/` include placeholders.

## Notes
- For online orders use your DoorDash, Uber Eats or other links in `config.json`.
- For reservations integrate a service later or forward to phone or Google Maps.
- Replace Google Maps iframe with a direct embed URL once the address is final.
