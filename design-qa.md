# Design QA

## Evidence

- Source visual truth: `qa-artifacts/design-audit-2026-07-26/01-home-mobile.png`
- Implementation screenshots:
  - `qa-artifacts/design-implementation-2026-07-26/services-desktop.png`
  - `qa-artifacts/design-implementation-2026-07-26/pricing-desktop.png`
  - `qa-artifacts/design-implementation-2026-07-26/pricing-mobile.png`
  - `qa-artifacts/design-implementation-2026-07-26/pricing-card-mobile.png`
- Combined comparison: `qa-artifacts/design-implementation-2026-07-26/source-vs-pricing-mobile.png`
- Viewports: 1440 × 900 desktop and 390 × 844 mobile.
- Pixel dimensions: screenshots match their CSS viewport dimensions at 1× density. No density normalization was required.
- State: public, signed-out, initial page state; pricing card was also checked after scrolling.

## Full-view comparison

The source homepage and redesigned pricing page were combined into one 804 × 844 image. The implementation carries over the cream canvas, black heavy display type, coral emphasis, fine ASCII field, outlined pills, compact brand lockup, and rounded controls. The mobile hierarchy and spacing are consistent without copying homepage-specific content placement.

## Focused-region comparison

The featured pricing card was checked separately at 390px wide. The coral card, lime recommendation badge, large price, readable supporting text, term summary, feature list, and rounded geometry remain legible with no horizontal overflow.

## Required fidelity surfaces

- Fonts and typography: display weight, tight tracking, compact line height, body scale, and uppercase utility text match the homepage system.
- Spacing and layout rhythm: desktop content stays inside the viewport; mobile gutters, section gaps, pills, and cards remain consistent.
- Colors and tokens: cream, black, coral, lime, muted cream, and border grey map directly to the homepage palette with accessible body-text contrast.
- Image quality and assets: the existing Watermelon logo and existing ASCII field are reused. No placeholder or approximate image assets were introduced.
- Copy and content: original page meaning is retained. Pricing now exposes best-fit guidance, minimum term, hosting treatment, and post-launch care at the decision point.

## Findings

No actionable P0, P1, or P2 visual differences remain.

## Comparison history

- Earlier P1: secondary-page hero content was clipped beyond the right edge at 1440px.
  - Fix: replaced the narrow offset dark layout with a full-width editorial shell capped at 1536px and fluid gutters.
  - Post-fix evidence: `services-desktop.png` shows the complete hero, description, and pills within the viewport.
- Earlier P1: secondary routes used a separate dark visual system and inconsistent navigation.
  - Fix: rebuilt the shared shell, header, footer, sections, rows, buttons, and cards with the homepage tokens and navigation architecture.
  - Post-fix evidence: `source-vs-pricing-mobile.png` shows the matched palette, typography, ASCII treatment, and brand lockup.
- Earlier P2: pricing terms were separated from the featured offer.
  - Fix: added best-fit copy and concise commitment, hosting, and ongoing-care terms directly to each pricing card.
  - Post-fix evidence: `pricing-card-mobile.png` shows all decision-critical information together.

## Primary interactions and runtime checks

- Navigation destinations and primary CTA were present in the browser DOM.
- Responsive mobile menu control rendered at 390px.
- Pricing links and project CTA rendered with valid destinations.
- Browser console checked: no warnings or errors.
- Production build passed.
- ESLint passed.

## Follow-up polish

- P3: consider keeping the mobile “Start a project” CTA visible beside a smaller menu icon if later analytics show menu discovery is weak.

final result: passed
