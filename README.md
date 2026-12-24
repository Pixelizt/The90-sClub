# The 90s Club — Taproom and Kitchen

Site for **The 90s Club** (Maps name) / **The 90s Club Taproom and Kitchen**, Millennium Plaza, Hebbagodi, Electronic City, Bangalore.

Visual system follows the Luxdin hospitality layout: Cormorant Garamond headings, Inter body, ivory pages, Club Gold pills, and full-bleed venue photography. Next.js App Router, not a Framer file.

English only. Customer line is **+91 96321 41188** (calls and WhatsApp), from the client brief and wireframe. The 48811 number is the contact person, not a customer line, and the copy check blocks it.

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:3847](http://127.0.0.1:3847).

```bash
npm run lint
npm run check-copy
npm run build
npm start
```

`npm start` also uses port 3847.

## Pages

| URL | Role |
|---|---|
| `/` | The 18-section wireframe: top bar, header, hero, highlights, about, offers, signatures, menu preview, craft beer, parties + WhatsApp enquiry form, gallery, Google reviews, founders, coming soon + WhatsApp opt-in, location, FAQ, footer, sticky action bar |
| `/menu` | Full food card with prices; drinks and offers by enquiry |
| `/kerala-food` | Kerala kitchen and signatures |
| `/visit` | NAP, map, hours, phone, parking, catchment. `/contact` 301s here |

## Ad landing pages

Pages made for ads are finished pages from the Pixelizt landing-page starter. Each one sits in its own folder in `public/`, with its own `style.css`, fonts, images and scripts. They do not use the site's layout, header, footer or components.

| Page | Folder | Address | Preview it came from | Added |
|---|---|---|---|---|
| Team lunch and dinner | `public/team-lunch-dinner/` | https://www.the90sclub.in/team-lunch-dinner (thank-you page: `/team-lunch-dinner/thank-you`) | https://90sclub-v2-preview.vercel.app, made by Aayush | 24 Dec 2026 |

Next.js does not serve `index.html` for a folder in `public/`, so `next.config.ts` has one rewrite for each address (`/team-lunch-dinner` and `/team-lunch-dinner/thank-you`).

Redo these five things whenever a newer preview replaces the folder:

1. Every `href` and `src` in `index.html` and `thank-you.html` starts with `/team-lunch-dinner/`. The page is served without a trailing slash, so the starter's relative paths (`img/…`, `style.css`) would point at the site root and break.
2. `config.js` has `thanks: "/team-lunch-dinner/thank-you"`, for the same reason.
3. The share image address (`og:image`) uses www.the90sclub.in.
4. Two tag snippets are pasted in by hand, because these pages do not get them from `app/layout.tsx`: the Stape Tag Manager (GTM-MSF4N877, loaded from xlvcqkio.in.stape.io) and Microsoft Clarity. The site's Google tag (GTM-MK8472J6) is left off these pages on purpose: the Stape container has its own Google tag for the same Google Analytics property (G-44YPCWL0WL), so these pages load that property once, through Stape. Every other page still gets all three from `components/analytics.tsx`, with the IDs in `lib/analytics.ts`. `GTM_ID` in `track.js` stays empty so Tag Manager loads only once.
5. The preview's own `robots.txt` and `vercel.json` are left out. Its one-day cache rule for photos and fonts is in `next.config.ts`.

Good to know:

- Hidden from Google on purpose: both pages keep `noindex,nofollow`, they are not in the sitemap and no page links to them.
- The form pushes these events to the dataLayer: `form_start`, `form_step`, `generate_lead` (form finished), `whatsapp_click` (Send on WhatsApp tapped on the thank-you page), `copy_plan`. Tag Manager needs triggers for them before ads can count enquiries.
- `img/sample-team-dinner.webp` (the top photo) and the seven `img/free-….webp` photos are stock photos, not the club's own.
- `npm run check-copy` does not scan `public/`, so the copy rules below are not checked on these pages.

## Deploy on Vercel

Pushing to `main` deploys to production at [https://www.the90sclub.in](https://www.the90sclub.in). The bare domain and the old `the90-s-club.vercel.app` address redirect there. Canonical, sitemap, and JSON-LD use that origin unless `NEXT_PUBLIC_SITE_URL` is set. DNS: `A @ 76.76.21.21`, `CNAME www cname.vercel-dns.com`.

## Photos, logo, icons

Photographs in `public/photos/` are enhanced versions of the client Photo Drive frames (assets-v2). Filenames are stable so later replacements can drop in.

The venue is on the rooftop level but fully enclosed and air-conditioned. Never write open-air, terrace, or rooftop tables; the copy check blocks these.

Five stock dish photographs in `public/photos/stock/` (Pexels, free licence) are used only for the signature plates on the home page and the Kerala page. They are listed in `lib/photos.ts` under `stockDishes` and should be replaced as the photoshoot delivers.

The official gold logo lives in `public/brand/` and is not redrawn.

App icons: `app/favicon.ico`, `app/icon.svg`, `app/apple-icon.png`, plus `public/icon-192.png`, `public/icon-512.png`, `public/maskable-512.png`, `public/og-image.jpg`, and `public/site.webmanifest`. Theme colour is `#0A0907`.

## Copy rules

Keep Call, Directions, WhatsApp, and Instagram as the only actions. Do not add Swiggy or Zomato.

Do not write microbrewery, brewery, nightclub, multi-cuisine headlines, competitor names, award claims, or “best bar”. Live music, karaoke, and dancing stay as facts on the rooftop and visit pages.

Hours on the site are 12 PM–12 AM every day, till 1 AM on event nights. Offers (₹999 Bucket Beer Combo, BOGO on selected drinks) and the Mangalorean specials preview come from the client brief and the wireframe. Forms on the home page open WhatsApp with a prefilled message; nothing is stored server-side.

`npm run check-copy` scans `app`, `components`, and `lib` for the hard never-say list.
