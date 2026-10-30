# Watermelon Web — GSAP interaction pass

Completed locally on 30 October 2026. Preview: http://localhost:3000.

## Implementation

- Installed GSAP 3.15.0 and @gsap/react 2.1.2.
- Replaced Web Animations API menu/disclosure/reveal code with GSAP timelines, React contexts and ScrollTrigger.
- Mobile menu: 280ms panel entrance, bounded link sequence, 180ms exit, reversible from the current frame; native dialog focus, Escape and scroll locking retained.
- Services, FAQs and legal contents: independent measured expansion, coordinated icon/content feedback, inert closed content, natural height restored after expansion.
- Shared controls: directional arrow feedback, navigation and project-title underlines, short press feedback, keyboard focus responses and field-label motion.
- Gallery: animated position line and count, retained native scroll snapping, mouse dragging and keyboard navigation.
- Forms: selected checkmarks, short validation feedback, stale field errors cleared on correction.
- Reduced motion: static states, runtime preference changes settle active animations; contexts revert effects and event listeners on route changes/unmount.
- Updated DESIGN.md's implementation rule to reflect the requested GSAP adoption. Approved typography, real imagery, palette and native scrolling retained.

## Verification

- TypeScript: pass.
- ESLint: no errors; existing next/no-img-element warning in components/logo.tsx.
- Production build: pass.
- Chromium and WebKit: mobile menu entry/exit, interruption, focus trap, Escape/focus return, reduced-motion changes, same-page navigation and gallery keyboard End verified with zero runtime exceptions.
- Desktop: hover arrow moved 3px and returned to zero; service/FAQ reversal finished in correct state with no residual height; gallery next and mouse drag advanced correctly.
- Responsive/accessibility: no horizontal overflow or axe WCAG A/AA violations in tested states on homepage at 320px, pricing at 768px, project brief at 390px, terms at 390px and support at 390px. Desktop screenshots at 1440px; mobile screenshots at 390px.
- Form error recovery, focus and selected-state feedback verified. Delivery error was intercepted. A restored test draft also reached the local 202 development fallback; server logs confirm email was not configured and no email was sent. No payment submitted.
- Impeccable detector: no findings in the eight motion implementation files; result in gsap-detector.json.

## Guideline and React review

- components/interaction-motion.tsx — pass: native controls, keyboard parity, interruption, delegated listeners and route cleanup.
- components/site-header-menu.tsx — pass: focus preservation, reduced motion, immediate cancellation and faster exit.
- components/motion-details.tsx / components/studio-faq.tsx — pass: independent disclosure state, inert collapsed content and restored automatic height.
- components/scroll-motion.tsx — pass: content visible by default, no arrival replay, one-shot offscreen entrances, preference cleanup.
- components/home/project-gallery.tsx — pass: native gestures, keyboard alternatives, disabled boundaries, live count and decorative progress indicator.
- lib/use-form-motion.ts / project and support forms — pass: labeled native fields, visible focus, static selected states and associated errors.

Bounded disclosure height animation is an intentional DESIGN.md exception to the generic transform/opacity-only recommendation. The small underline paint is limited to the active link. No continuous animation or scroll hijacking was introduced. Automated accessibility checks supplement the manual tests; they do not establish universal conformance.

Guidance used: project DESIGN.md, Taste, Apple Design, Impeccable Animate/Polish, React best practices, and [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md). Implementation checked against [GSAP's React guidance](https://gsap.com/resources/React/) and [matchMedia documentation](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/).

## Screenshots

- gsap-desktop.png
- gsap-gallery-desktop.png
- gsap-mobile.png
- gsap-menu-mobile.png
- gsap-gallery-mobile.png
- gsap-form-mobile.png
- gsap-support-mobile.png
