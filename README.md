# Dia Jewels — The Art of Forever

Responsive luxury lab-grown diamond jewellery concept storefront. Built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, and Lucide icons.

All 16 sample product names, INR prices, variants, specifications, delivery details and business statements are demonstration content. Campaign and product imagery is AI-generated concept photography, not verified images of Dia Jewels inventory, people, makers or stores. No real payments, appointments, consultations or email signups are processed. Bag/wishlist preferences are stored in browser local storage; form details remain in browser memory only.

## Run the delivered source

Extract `dia-jewels-source.zip`. Install Node.js 22 or compatible LTS and pnpm 11.25.0, then run inside the extracted `dia-jewels/` folder:

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

Open `http://localhost:3000`. Dependency installation and the first font build require an internet connection. The source delivery contains all 51 original photographs under `public/visual-assets/`; its `lib/assets.ts` uses local URLs, so product/campaign photography needs no Manus account or storage credentials.

The active managed Preview/checkpoint uses authoritative image URLs at `/manus-storage/public/async-images/...`. The packaging script changes only that registry in the ZIP and bundles the identical verified originals; the asset manifest retains their provenance. All other application source is the same.

## Production build

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm build
corepack pnpm typecheck
```

The prerendered site is written to `out/`. Serve that directory with a static web server supporting directory index pages. No commerce server, database or payment credentials are required for this demo.

## Storefront capabilities

The site includes the cinematic responsive landing page, five category routes plus the all-jewellery route, sixteen dedicated product detail pages, category/price/metal/occasion/shape filters, sorting, instant search, photo gallery and zoom, metal-based sample prices, ring size choice, persistent local bag/wishlist, simulated no-payment checkout, appointment booking, account and bespoke consultation dialogs, account-enabled mobile navigation, and keyboard-operable diamond education tabs.

The signature story uses three photographic angles with GSAP-driven approach, crossfades and macro reveals, not artificial procedural jewellery. Framer Motion handles entrances, Lenis owns smooth scrolling, and reduced-motion visitors receive a static readable experience.

## Verification and visual handoff

`QA-results.json` records the interaction suite, including search, persistence, cart quantities/removal, simulated checkout, filters, dynamic variants, gallery/zoom, both consultation forms, mobile account access, reduced-motion chapter visibility and runtime errors. `site-verification.json` checks built internal routes/anchors and photo references. `layout-verification.json` records desktop/tablet/mobile layout and normal-motion runtime checks.

The separate `dia-jewels-visual-assets.zip` contains all 51 final WebP photographs with a manifest. No failed-generation placeholders or watermarks are included. The source archive excludes credentials, dependency directories and build caches.
