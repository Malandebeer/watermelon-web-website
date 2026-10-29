# Compact work gallery and pricing — 29 October 2026

Uses Impeccable's responsive adaptation guidance within the approved Watermelon identity. The owner's explicit gallery request supersedes the earlier stacked editorial-work layout.

## Implementation
- Four real client projects in a native horizontal scroll-snap gallery. No autoplay, looping, tilt or page-scroll interception.
- Visible next-card preview, position indicator, 46px previous/next buttons, arrow/Home/End keyboard navigation and mouse dragging. A drag suppresses the resulting pointer click without blocking keyboard activation. Pointer cancellation, lost capture, release outside and window blur clear drag state.
- Touch uses browser-native scrolling rather than synthetic drag code. Trackpad horizontal scrolling is retained; vertical wheel input continues scrolling the page.
- Homepage pricing is a quiet overview: 28px prices and plan titles, simple text actions, shorter rows and full subscription terms. All inclusions remain on the pricing page, reached through an explicit comparison link. No prices or ownership/cancellation facts changed.

## Evidence
Production Next.js build, TypeScript, changed-file ESLint and whitespace checks pass. WebKit screenshots inspected at desktop/mobile; no overflow at 1440, 768, 390 or 320px. Mobile work section is approximately 493px tall at 390px. Pricing overview is approximately 641px tall at 1440px.

Verified next/previous boundaries, Home/End, mouse drag, click suppression after drag, horizontal wheel movement, vertical scrolling across the gallery, and reduced-motion navigation. Last-card control disables correctly. Full pricing retains its inclusions and the comparison link works.

Corrected the initial automated accessibility finding by using a valid group container for each labelled slide. Final axe scan reports zero violations. Fresh-session navigation reports zero runtime errors. A reused-tab navigation cancellation surfaced a prefetch warning; it did not reproduce in a fresh page. Existing local analytics resources remain unavailable.

Web Interface Guidelines review: labelled buttons, native links, descriptive images with dimensions, visible focus, equivalent button/keyboard controls, reduced-motion handling, no autoplay, and stable image proportions. No new dependency was required.

## Testing limits
Evidence comes from desktop WebKit with emulated viewport sizes, real mouse-drag input and synthesized wheel/keyboard input. A physical iPhone/Android swipe was not available and is not claimed tested. Native touch scrolling is intentionally left to the browser. These changes remain local.
