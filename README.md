# Bliss Home Furniture

A responsive furniture catalog built with React and Vite. The site opens in Albanian and remembers the visitor's choice of Albanian or English.

## Local preview

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

## Production and tests

- `npm run build` creates the static site in `dist/`. Serve the contents at the web root.
- `npm run preview` serves that build locally.
- `npm test` builds the site and runs the Playwright checks in an installed copy of Google Chrome. Tests include every product view, swatch, quote link, mobile navigation, image zoom, language selection and showroom video. They do not contact the business.

The catalog needs no database or API key. A quote request opens an editable WhatsApp message. The visitor chooses whether to send it. Use the public site URL for shareable product links after deployment.

## Updating the site

- The Google Maps pin is an approximate midpoint on the Vushtrri–Prishtina highway. Change `mapCoordinates` in `src/catalog.js` to update both the embedded map and its external link. When the showroom location is confirmed, update the temporary notice and iframe title in `src/Studio.jsx` in both languages.
- `src/catalog.js` contains business links, category names, product copy and finishes. A product URL like `#produkt/door/1` points to an item and its zero-based photo position. Preserve the ID and photo order when editing existing items.
- For a new photo gallery, use `installation` with the number of photos in the set. Store `id.webp`, `id-2.webp`, and subsequent numbered views in `public/images/`. Supply a 640-pixel-wide `id-card.webp` preview of the first photo. The optional bilingual retouch note applies only to that first view.
- Product photos, color previews, vector logos and the showroom video are local files under `public/`. Each color set starts with the photographed finish. Additional swatches are simulations. Confirm available finishes with Bliss Home before promoting them as stock.
- `src/Hero.jsx` contains navigation and the opening gallery. `src/Products.jsx` contains the previews, filters and product dialog. `src/Studio.jsx` contains the project, showroom and contact sections.
- The original generator scaffold remains separate in `src/cli.js` and `templates/`. It does not run as part of the site.

See [SOURCES.md](SOURCES.md) for client photos, business details, credits and editing notes.
