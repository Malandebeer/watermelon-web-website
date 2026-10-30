# Rebuild verification — 29 October 2026

Design: replaced the homepage composition, header, mobile menu, footer, typography, palette, project presentation, services and pricing layout. Updated the shared interior-page styling. The homepage prompt carries an idea into the existing project brief; service links preselect the project type.

## Web Interface Guidelines review

- components/home/homepage.tsx — pass: semantic sections, labelled prompt, real links, image dimensions, decorative icons hidden, hero image priority and deferred portfolio imagery.
- components/site-header.tsx and components/site-header-menu.tsx — pass: native modal dialog, keyboard dismissal, focus return, navigation links and scroll offset. Safe-area padding and contained sheet scroll.
- components/project-brief-form.tsx — pass for changed flow: bounded query input, explicit labels, lazy state initialization and preserved validation. Invalid submissions focus the first field.
- app/home.module.css — contrast strengthened over the photograph; mobile input uses 16px to avoid automatic zoom; reduced-motion variant verified.
- components/pricing-plans.tsx, components/site-footer.tsx and shared page components — pass: heading structure, readable legal terms, visible focus and semantic links.
- React review — removed unused global UI provider (its previous client chunk was approximately 91 KB uncompressed), removed animated FAQ height changes and kept static homepage content on the server.

## Verification

- TypeScript check: pass.
- ESLint on changed active components: pass.
- git diff --check: pass.
- Production build: pass.
- WebKit desktop 1440px and mobile 320px, 390px, 402px and tablet 768px: no horizontal overflow.
- Mobile menu opening, Escape, focus return and section offset: pass.
- Homepage idea handoff, service preselection, form validation and simulated contact submission: pass. No real enquiry was sent.
- About, pricing, terms and support pages: HTTP 200; checked at desktop and mobile widths.
- Reduced motion: no hero entrance animation; native instant scrolling.
- Production preview: fonts loaded, project idea retained, menu focus restored, no JavaScript runtime exceptions.
- Local production preview cannot serve Vercel's hosted analytics endpoints; those two scripts return 404 locally. The manifest also retains its existing production-origin warning. Neither prevents the website or form UI from working. Live email delivery and payment processing were not exercised.

Screenshots: rebuild-desktop.png, rebuild-hero.png, rebuild-mobile.png, rebuild-mobile-hero.png, rebuild-mobile-menu.png, rebuild-320.png, rebuild-brief-desktop.png, rebuild-brief-mobile.png and supporting-page screenshots in this folder.
