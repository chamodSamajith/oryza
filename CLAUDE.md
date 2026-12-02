# ORYZA — project brief

Dark-themed clothing storefront. React 19 + TypeScript + Vite + Tailwind v4 (CSS `@theme` tokens, no
`tailwind.config`) + React Router v7 + Zustand v5 (`persist` → localStorage) + framer-motion. Deployed to
GitHub Pages at `chamodsamajith.github.io/oryza` via `.github/workflows/deploy.yml`, which triggers **only
on push to `main`**.

## No backend, by design (for now)

There is no server and no payment gateway. Checkout is a `wa.me` WhatsApp deep link pre-filled with the
order — the owner confirms orders over WhatsApp chat. Everything else that would normally need a backend
(catalog, auth, reviews, "purchases") is simulated client-side with Zustand stores persisted to
localStorage, seeded once from static seed data, then fully live/mutable from that point on. Each store has
a thin `src/data/*Repository.ts` wrapper (reactive `useX()` hooks + plain functions) so swapping the
internals for real `fetch()` calls later is localized to that one file, not a rewrite.

Standing architectural pattern — keep using it for any new "backend later" feature:
`src/store/xStore.ts` (persisted Zustand, seeded once) → `src/data/xRepository.ts` (hooks + functions) →
components only ever import from the repository, never the store directly.

## Admin panel

Hidden CMS at `/admin` (not linked in any nav). It is the **real source of truth for the whole catalog** —
full CRUD over products *and* categories/options, not just extra products bolted onto seed data. Gated by a
passcode in `VITE_ADMIN_PASSCODE` (see `.env.example`). This is obscurity, not security: on a static site
the passcode ships in the public JS bundle and is inspectable in dev tools by anyone who finds the route.
Replace with real backend auth before relying on this to keep the catalog private. The catalog also lives
in the browser's own localStorage — products added on one device/browser don't appear for visitors on other
devices until there's a real backend/database.

## Accounts, auth, and "verified purchase" reviews

`src/store/userStore.ts` is a FE-only demo auth store — **passwords are kept in plain text in
localStorage**. This is fine for a local demo only and must be replaced with real backend auth (hashed
passwords, server-issued sessions) before real customers use it.

Review submission is gated: a visitor must be signed in *and* have "purchased" the product. Since there's
no real payment/order backend, a purchase is simulated — a product is marked purchased for the
currently-logged-in user the moment they trigger WhatsApp checkout (Buy Now on the product page, or
Checkout via WhatsApp in the cart; see `recordPurchase()` in `src/data/userRepository.ts`, called from
`src/pages/ProductDetail.tsx` and `src/pages/Cart.tsx`). This is an explicit heuristic, not a real
verification, and is called out in the UI copy itself.

## Known Zustand gotcha

A Zustand selector must never return a freshly-computed array/object inline
(`useStore(s => s.items.filter(...))`) — `getSnapshot` returns a new reference every call, causing
"Maximum update depth exceeded" infinite loops. Select the raw stable array/field, then derive with
`useMemo` in the hook/component. See `useReviews` (`src/data/reviewRepository.ts`) and `useCurrentUser`
(`src/data/userRepository.ts`) for the correct pattern.

## Linting

Project uses **oxlint**, not ESLint — config at `.oxlintrc.json`. `react/only-export-components` is set to
`warn` and left as a pre-accepted non-blocking warning (several files intentionally export a hook/constant
alongside a component).
