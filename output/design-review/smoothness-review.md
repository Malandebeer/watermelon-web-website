# Interaction refinement — 29 October 2026

## Reproduced defect
At 390px, opening Website redesigns moved its summary from y=505.41 to y=255.73: a 249.67px jump caused by automatically collapsing the previous service. Independent disclosures now retain the clicked control's position. The same correction applies to FAQ answers.

## Changes
- Native service disclosures retain no-JavaScript behavior and keyboard activation, with interruptible 280ms expansion. FAQ answers use a bounded grid expansion and inert hidden content. Multiple answers can remain open.
- Menu animation is one 280ms panel arrival and a 180ms exit. Removed text scaling and competing item staggers.
- The header's blur lives on a persistent background layer with an opacity transition; the entire fixed header no longer switches backdrop-filter on and off.
- Scroll reveals use small translations and subtle opacity changes. They no longer crop screenshots or rewind content already visible on arrival.
- Pointer section navigation no longer focuses a whole section with a large outline. Keyboard navigation retains destination focus. Browser-native scrolling and the header offset remain intact.
- Stable scrollbar space, aligned footer metadata, unbroken hero links and fluid desktop section spacing reduce small visual discontinuities.
- Motion guidelines and reusable brand timings updated.

## Verification
Production Next.js build and TypeScript/changed-component lint passed. WebKit checks at 1440, 390 and 320px: no horizontal overflow, missing images or runtime exceptions. Inspected desktop/mobile screenshots and menu. Service and FAQ clicked-control displacement: 0px. Rapid disclosure reversal settles correctly. Keyboard disclosure activation works. Escape restores menu focus and scrolling. Reduced-motion check: 0 running animations. Automated axe scan: no violations. Anchor destination clears the 88px header at approximately 104px.

## Interface and React review
Native semantics and visible focus preserved; hidden FAQ content is inert and aria-hidden; disclosure animations are cancelled on unmount; no new animation dependency. Intentional Web Interface Guidelines exception: disclosure height/grid-size animates for 280ms to avoid abrupt content insertion. Other added motion uses transform or opacity. No infinite animation, scroll hijacking or per-frame JavaScript scrolling.

## Limits
Desktop WebKit at emulated phone sizes, not a physical-device frame-rate certification. A visual pass cannot establish that a site is objectively perfect. Existing local analytics endpoint warnings are not runtime exceptions. Changes are local and have not been redeployed in this pass.
