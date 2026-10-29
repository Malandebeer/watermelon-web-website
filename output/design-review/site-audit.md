# Watermelon Web — site audit

29 October 2026 · Local production build · Impeccable audit, Playwright CLI, axe-core and [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md).

## Implementation integrity

**Pass.** The site expresses a consistent Watermelon identity: the original watermelon mark, Instrument Serif and DM Sans, warm canvas, forest green, real portfolio imagery and native scrolling. The typography pass establishes 17px body copy, 16px secondary copy, 15px labels/controls and a 14px supporting-text floor on the homepage and shared chrome. The bundled Impeccable detector reported no findings. That result is supporting evidence, not a substitute for browser checks.

## Executive summary

Final assessment: **17/20 — Good**, up from 16/20 before the verified cleanup. No blocking or major issue was reproduced in the tested local paths. Three cleanup findings were verified and fixed: two semantic warnings grouped as one issue, short footer touch targets, and outdated manifest colours. Two analytics resources also fail only in this localhost environment.

| Dimension | Final score | Evidence |
| --- | ---: | --- |
| Accessibility | 3/4 | No automated WCAG-tagged violations; both landmark warnings resolved. Keyboard and form-error checks pass; full screen-reader testing remains outstanding. |
| Performance | 3/4 | Bounded motion, optimized portfolio images, approximately 113 KiB gzip of observed homepage JavaScript. Field performance remains unmeasured. |
| Theming | 3/4 | Manifest now matches the approved light theme. Some surface-specific colour values remain literal CSS rather than reusable tokens. |
| Responsive design | 4/4 | No overflow across four widths; standalone footer links now have 44px touch heights. |
| Implementation integrity | 4/4 | Original assets, working destinations, coherent tokens and preserved business facts. |

This is an engineering assessment, not a Lighthouse score or a WCAG certification.

## Verified findings

### P2 — Footer links have short touch targets

- **Location:** `components/site-footer.module.css:68`.
- **Category:** Responsive design / accessibility.
- **Evidence:** Legal and credit links measured about 22.4px high on a 390px viewport. Their spacing satisfied the automated AA target-spacing check; this is a practical touch usability improvement, not a claimed WCAG AA failure.
- **Impact:** These links require more precise finger placement than the main navigation.
- **Recommendation:** Give standalone footer links a 44px minimum touch height. Keep inline links in prose inline.
- **Suggested command:** `$impeccable adapt`, followed by `$impeccable polish`.
- **Status:** Fixed and verified in the final confirmation pass.

### P2 — Supporting content uses nested complementary landmarks

- **Locations:** `app/start-project/page.tsx:52`; `app/support/page.tsx:81`.
- **Category:** Accessibility / semantic structure.
- **Evidence:** axe reports `landmark-complementary-is-top-level` on each route. Both panels belong to the main page content and sit inside its main landmark.
- **Impact:** A redundant complementary landmark can make screen-reader landmark navigation less clear.
- **Recommendation:** Use labelled sections for these in-page content groups.
- **Standard:** axe best-practice warning; not a WCAG-tagged violation in this scan.
- **Suggested command:** `$impeccable harden`, followed by `$impeccable polish`.
- **Status:** Fixed and verified in the final confirmation pass.

### P3 — Installable-app colour has drifted from the brand

- **Location:** `app/manifest.ts:12`.
- **Category:** Theming.
- **Evidence:** Manifest background/theme colours use `#f4f2ed`; the current canvas and browser theme use `#f7f7f2`.
- **Impact:** Installed-app chrome can show the previous palette.
- **Recommendation:** Match the approved canvas colour.
- **Suggested command:** `$impeccable polish`.
- **Status:** Fixed and verified in the final confirmation pass.

### P3 — Local analytics endpoint warnings

- **Location:** `app/layout.tsx:106` and `app/layout.tsx:109`.
- **Category:** Environment / observability.
- **Evidence:** `/_vercel/insights/script.js` and `/_vercel/speed-insights/script.js` return 404 on localhost. No JavaScript runtime exception was captured across the tested pages.
- **Impact:** Local analytics are unavailable and the console contains resource warnings. This does not establish a production failure.
- **Recommendation:** Verify the integration in its intended hosting environment; retain the production analytics configuration until then.
- **Suggested command:** `$impeccable audit` on the deployed environment.
- **Status:** Local limitation; unchanged.

Severity count before cleanup: **P0: 0 · P1: 0 · P2: 2 · P3: 2**. One finding can cover multiple instances.

## Coverage and evidence

- Twelve routes returned HTTP 200: `/`, `/about`, `/pricing`, `/start-project`, `/support`, `/privacy`, `/terms`, `/refunds-cancellations`, `/canva`, `/project-submitted`, `/checkout/success`, `/support/thanks`.
- Layouts measured at 1440, 768, 390 and 320 CSS pixels. No document-level horizontal overflow. Desktop/home and mobile/home, brief, studio, support, pricing and menu screenshots were inspected.
- axe-core scanned all twelve desktop routes using WCAG 2 A/AA, 2.1 A/AA, 2.2 AA and best-practice tags. The open mobile menu and mobile enquiry form received additional scans.
- Some contrast over photography could not be decided automatically. The photographic hero was inspected visually; no claim of exhaustive pixel-level contrast certification is made.
- Text enlarged to 200% through the root font size on home, pricing and enquiry at 1280px: no horizontal overflow or out-of-viewport sampled text. This is a text-resizing check, not physical-device browser zoom certification.
- Menu: repeated Tab stays in the dialog; Escape closes it and returns focus; scrolling unlocks. Menu works at 950px and closes cleanly when resizing to desktop.
- Reduced motion: after preference propagation and a settled frame, no active animations remain. The initial immediate sample was discarded as a timing artifact and checked again.
- Section navigation lands at 104px beneath an 88px header. Fifteen distinct homepage internal hrefs returned 200.
- Query-string idea and project type prefill correctly. Empty submission focuses Name and announces its error. A simulated server failure retains values and allows retry; simulated success reaches the confirmation page.
- **No real enquiry was sent and no payment was initiated.** Email delivery, payment settlement and provider webhooks were not tested.
- Radio inputs measured 12px but belong to 142 × 64px clickable labels. This is not a touch-target defect.
- Build, TypeScript and diff checks passed. Changed TSX linting has no errors; the existing native-image rule warns about the reused small logo component.
- Observed homepage chunks: 14, 358,426 raw bytes, estimated 115,285 gzip bytes from the built files. WebKit resource timing returned zero transfer sizes, so those were not used as measurements. This does not measure LCP, INP, CLS or slow-network performance.

## Final confirmation and interface review

- Home, enquiry and support pass the final mobile axe scan with zero violations, including best-practice rules. The two previous warnings no longer appear.
- Footer links measure at least 44px in height. Final mobile and desktop footer screenshots were inspected; no overflow was introduced.
- The served manifest now returns `#f7f7f2`.
- Production build, TypeScript, lint for the final changed pages and diff checks pass.
- No P0, P1 or P2 finding remains from this pass. The P3 localhost analytics limitation remains.
- Web Interface Guidelines review: `components/home/homepage.tsx`, `app/home.module.css`, `components/site-header.tsx`, `components/site-header-menu.tsx`, `components/site-header.module.css`, `components/site-footer.tsx`, `components/site-footer.module.css`, `components/pricing-plans.module.css`, `components/project-brief-form.module.css`, `components/ui/ui.module.css`, `app/start-project/page.tsx`, `app/support/page.tsx` — pass for the scoped changes. The existing logo's native image has explicit dimensions and descriptive/empty alt as appropriate; its lint optimization warning is not a broken-image or accessibility failure.
- React review: content remains on the server, icon imports stay specific, the logo is a shared component, and no new effect or animation dependency was introduced. The menu's resize threshold matches its CSS breakpoint.
- Intentional brand exceptions: sentence-case headings, personal first-person studio voice, a light-only palette, and the bounded image clip-path reveal follow the approved DESIGN.md rather than generic guideline preferences.

## Patterns and strengths

The main typography problem was numerous small sizes and repeated introductions. The finished type pass reduces that variation, removes redundant section descriptions and project category labels, and uses direct section headings. The original logo now appears in the header, mobile menu and footer. These choices are saved in `BRAND.md`, `DESIGN.md` and `brand/tokens.json`.

Native links, labelled controls, visible focus, responsive image sizing, persistent form values and one-time motion are strengths to preserve. Do not reintroduce decorative labels or tiny mobile captions during later work.

## Limits and follow-up

This audit used desktop WebKit with emulated viewport sizes, not a physical iPhone, a screen-reader session, a Chrome/Firefox cross-browser matrix, or synthesized touch gestures. No custom drag gestures exist in the audited core flow. Dynamic product-detail pages and external portfolio websites were outside this pass.

After the local cleanup, the useful next steps are a physical-device/VoiceOver check and deployed-site performance and provider checks. Use `$impeccable audit` for those targeted checks and `$impeccable polish` for any verified fixes.

Evidence files: `type-check.json`, `site-audit-data.json`, `site-audit-interactions.json`, `site-audit-confirm.json`, `site-audit-payload.json`, `site-audit-final.json`, `typography-detector.json` and the `type-*` / `audit-*` screenshots in this directory.
