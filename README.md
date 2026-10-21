# ORYZA — Clothing Beyond the Ordinary

Frontend storefront for ORYZA, built with React, TypeScript, Vite, and Tailwind CSS. There is no backend yet: product data is mocked locally, and checkout is replaced by a WhatsApp handoff — "Buy Now" / "Checkout via WhatsApp" opens a pre-filled WhatsApp message to the store owner with the selected item(s).

## Getting started

```bash
npm install
cp .env.example .env   # then set VITE_WHATSAPP_NUMBER
npm run dev
```

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — type-check and build for production
- `npm run lint` — run oxlint
- `npm run preview` — preview the production build

## Environment variables

- `VITE_WHATSAPP_NUMBER` — the store owner's WhatsApp number (with country code, digits only, e.g. `94771234567`). Used to build the `wa.me` checkout links.

## Project structure

- `src/pages` — route-level pages (Home, CollectionListing, ProductDetail, Cart, Wishlist, About, Account)
- `src/components/layout` — Navbar, Footer, Hero, mobile menu, search overlay
- `src/components/product` — product card/grid/rail, color swatch, size selector, size guide
- `src/components/common` — generic UI primitives (Button, Drawer, Modal, Badge, QuantityStepper)
- `src/data` — mock product catalogue and category tree (shaped to be swapped for real API calls later)
- `src/store` — Zustand stores for cart and wishlist (persisted to localStorage)
- `src/utils/whatsapp.ts` — builds the WhatsApp checkout deep link
- `public/logo`, `src/assets` — brand logo exports (favicon, apple-touch-icon, OG image, nav/footer lockups) generated from the source brand logo in `scripts/logo-src`

## Notes

- Product images are sourced from Unsplash's CDN as placeholders until a backend/admin exists to manage a real catalogue.
- The homepage hero video is a free-license stock clip from Mixkit, used as a placeholder until a brand video is available.
