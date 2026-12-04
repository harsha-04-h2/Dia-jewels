# Dia Jewels — The Art of Forever

Build the complete client-facing demo requested in uploaded brief. Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, Lenis and Lucide. Static-export serving; all shopping interactions and personal data remain in the browser. No real payments or external submission. No authentication backend: account opens a local demo profile panel.

## Design
Contemporary luxury fashion editorial: warm ivory #F7F3EB, champagne gold #C5A572, taupe #B5A18D, deep espresso #30251F, onyx #171717. Cormorant Garamond headings and Manrope interfaces. Large asymmetrical compositions, precise hairlines, square imagery and generous breathing room. Dia Jewels letterspaced custom editorial wordmark with a small geometric diamond emblem. Warm ivory is the dominant recognizable brand color. Voice is quiet and personal: “The Art of Forever.” and “Find the piece that feels like you.”

Hero is full-bleed warm campaign photography with a model at right and large dark editorial copy on the calm left. Transparent header becomes ivory on scroll. Original generated images provide category photography, all sample products and alternate shots, five occasion campaigns, atelier details and boutique interior. Avoid generic rounded components, gradients, glassmorphism and excessive gold ornament.

## Implementation and constraints
Home contains collection gallery, dark scroll-driven signature-ring photography sequence, bestseller edit, five occasions, craftsmanship, interactive diamond education, bespoke consultation and private appointment. Product images and sample catalogue do not represent verified Dia Jewels inventory. All specifications and prices are explicitly sample content. Educational content states lab-grown diamonds are diamond crystal and does not claim universal certifications or sustainability. Signature uses photographic crossfades/zoom with GSAP and one Lenis scroll architecture; no crude procedural jewellery. Reduced motion disables smooth scrolling and scrub movement.

Collection routes offer category, price, metal, occasion, shape filters and sorting. Sixteen distinct products have dedicated routes, galleries/zoom, sample metal-based pricing, ring sizes where relevant, care/delivery and related pieces. Search, bag and wishlist panels work globally. LocalStorage persists cart and wishlist. Demo checkout validates contact/shipping fields and gives a local order confirmation without requesting card details. Consultation collects requested preferences and reference file locally. Appointment modal offers future date and time. Accessible dialogs trap focus, support Escape, lock underlying scroll and return focus. Mobile menu and toast feedback complete the UI.

## Structure
- app/: App Router pages, metadata, layouts and CSS.
- components/: navigation, storefront sections, product cards/details, shop state/panels and local forms.
- lib/: typed product data, asset map, money/filter utilities.
- public/: route manifest, favicon, and 51 campaign/product photographs in WebP format.
- scripts/: targeted interaction checks.

Use the bundled `public/visual-assets/` files from both the Preview and GitHub repository. Configure a static Next export build and runtime. Build and typecheck, inspect desktop/tablet/mobile as explicitly requested, test shopping/forms and obtain a read-only validation agent. Save complete source and assets in archives and push an accepted main checkpoint. Deliver Preview and, when requested deployment succeeds, its permanent URL.
