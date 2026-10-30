# Polish verification — 29 October 2026

Implemented the requested refinement while preserving the approved identity:

- Pricing groups each plan's description, inclusions and decision into aligned columns. Phone layouts stack naturally, and the selected plan carries into the brief.
- Projects now form an editorial gallery with one lead story and two aligned supporting previews. Removed coloured mats and mismatched offsets.
- Scrolled navigation uses a translucent warm background with a 20px backdrop blur.
- Mobile navigation uses an inset forest panel, animated opening and faster closing, bounded link sequencing, keyboard focus cycling and native dialog semantics.
- Selected previews and headings animate once as they enter view; the studio steps appear in sequence. Reduced motion bypasses these effects.
- BRAND.md records the approved visual identity and voice. DESIGN.md governs its application. brand/tokens.json matches the live CSS palette.

## Web Interface Guidelines review

- components/site-header-menu.tsx — pass after correcting WebKit's focus escape. Tab cycling, Escape, outside dismissal, interrupted entrance, focus restoration, resize cleanup and delayed section navigation verified.
- components/site-header.module.css — pass: accessible controls, contained overlay scroll, safe-area spacing and readable menu contrast. Blur is confined to the header and the open menu backdrop.
- components/pricing-plans.tsx and components/pricing-plans.module.css — pass: semantic headings, grouped information, readable prices, preserved terms and responsive layouts.
- components/pricing-cta-link.tsx — pass: real links preserve modified-click behaviour; pricing choices reach the correct brief option.
- components/home/homepage.tsx and app/home.module.css — pass: real project imagery, dimensions, semantic destinations, consistent captions and responsive gallery.
- components/scroll-motion.tsx — reduced-motion handling, cleanup and visible default content verified. Intentional motion exception: the project preview uses a bounded 800ms clip-path reveal in addition to transform, following the animation playbook; it runs once per arrival and was verified in WebKit. Other added movement uses transform and opacity.
- React review — static content remains on the server; browser behaviour is isolated to small client components. Removed the unnecessary client boundary from pricing links. Effects clean up animations, observers and scroll locking.

## Checks

- Production build, TypeScript, changed-file ESLint and diff whitespace checks passed.
- WebKit at 1440px desktop, 768px tablet, 390px and 320px mobile: no horizontal overflow.
- Active scroll animation captured at 800ms; scrolled header computed as blur(20px) with a translucent background.
- Closing the menu during its arrival restores focus and scrolling. Focus remains inside the menu while tabbing. Section destinations clear the fixed header.
- Reduced-motion menu: zero running animations; opening, closing and navigation remain functional.
- Pricing page and chosen-plan handoff passed; cross-page menu navigation passed.
- No JavaScript runtime exceptions in the confirmation pass. Existing local-only Vercel analytics endpoint 404s and the production-origin manifest warnings remain unchanged.
- First inspection plus one confirmation pass completed. Screenshots are the polish-*.png files in this folder.
