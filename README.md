# Al Hadeeqa Contracting website

The site at [alhadeeqacontracting.com](https://alhadeeqacontracting.com).

React 18 on Create React App 5. After each build, `react-snap` pre-renders every route to static HTML so search engines and link previews see the full page.

## Run it

```bash
npm ci
npm start              # dev server on http://localhost:3000
npm run build          # production build plus pre-rendering, into build/
npm run check:assets   # fails if a page points at a missing image, video or PDF
```

To check that a change leaves pages untouched, build before and after and compare:

```bash
node scripts/snapshot-routes.mjs /tmp/before
node scripts/snapshot-routes.mjs /tmp/after
diff -r /tmp/before /tmp/after
```

## Deploys

Netlify builds and publishes **`main` straight to the live site**. Work on a branch and open a pull request: Netlify builds a deploy preview to check before merging.

## Routes

| URL | Page |
|---|---|
| `/` | `pages/HomePage.jsx` |
| `/services` | `pages/ServicesPage.jsx` |
| `/services/construction`, `/services/g1-buildings`, `/services/dewatering-shoring`, `/services/epoxy-flooring`, `/services/doors` | a page of their own in `pages/` |
| `/services/<id>` | `pages/ServiceLandingPage.jsx`, content from `data/services.js` |
| `/rentals` | `pages/RentalsPage.jsx` |
| `/rentals/<id>` | `pages/EquipmentFleetPage.jsx`, content from `data/equipmentCategories.js` |
| `/projects`, `/about`, `/contact`, `/faq` | the matching file in `pages/` |
| `/bunkers` | redirects to the static page `public/bunker.html` |
| `/bunkers/emergency-pod`, `/bunkers/compact-shelter`, `/bunkers/shelter` | `pages/BunkerTierPage.jsx` |
| `/the-vault` | redirects to the static page `public/vault.html` |
| `/blog/dubai-floods-march-2026-villa-waterproofing-checklist` | `pages/BlogWaterproofingChecklist.jsx` |

A new route goes in `src/routes.js` and `src/App.jsx`, and in `reactSnap.include` (`package.json`), `public/sitemap.xml` and `public/llms.txt`.

## Where things live

```
src/
  App.jsx       picks the page for the current URL and wraps it in the layout
  routes.js     URL matching
  components/   header, footer, contact forms, icons
  diagrams/     the two drawings, inlined as SVG
  sections/     blocks that pages are assembled from (Heroes, Blocks and ContactBlock are the refreshed set)
  pages/        one file per page
  data/         services, equipment, projects, FAQs, schema.org data
  constants/    contact.js: the phone number and WhatsApp links
  hooks/        page titles, meta tags and search data (usePageMeta), scroll helpers
  utils/        enquiry.js builds and sends the WhatsApp messages from every form
  styles/       tokens.js (colours, type), older shared styles and App.css
public/
  assets/       images, PDFs and videos (see ASSETS.md)
  _redirects    Netlify redirects
```

The phone number for the React pages is set in `src/constants/contact.js`. The static files in `public/` carry their own copies.

## Information still to come

`src/data/PLACEHOLDERS.md` lists every empty field that is hidden until Jan supplies it, and where to fill it in.

## Add a project photo

See [ASSETS.md](ASSETS.md).

## Tracking

`src/index.js` sends the GA4 events `whatsapp_click` and `phone_click`. Google Ads conversions depend on those names, so do not rename them.
