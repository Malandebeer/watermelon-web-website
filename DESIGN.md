# Watermelon Web — independent by design

> **Preview branch `preview/apple-redesign` (owner request, 11 December 2026).** An Apple Human Interface Guidelines pass over the whole site, kept as a revertable preview. The brand stays: logo, name, forest/off-white/sage palette, melon focus accent, Geist Serif Triangle display type, artwork and voice. The design language changes: system type (SF Pro on Apple devices, DM Sans elsewhere) for body and controls; a translucent header bar with centred navigation; capsule buttons and chevron text links; content in continuous-corner tiles (`--radius-tile`) on the canvas; centred page openings; pricing as side-by-side plan tiles; FAQs as an inset grouped list; contact and closing invitations as forest tiles; the footer artwork as a rounded tile. Where this note and the rules below differ, the note describes the preview.

Current direction requested by the owner on 1 November 2026: keep the bold white/green identity and Geist Serif Triangle, but develop a distinct Watermelon composition using a broad set of design references. The owner rejected the preceding design for following Nous's layout too literally. They explicitly authorize original Image Gen artwork, with **no watermelons or fruit in any new images**. Preserve prices, real work, business facts and working forms/payment routes.

## Composition

- An independent studio's editorial layout: left-aligned logo and navigation, a broad asymmetric opening, a single distinctive print illustration, and real project work immediately afterward.
- No viewport perimeter, centred crest with evenly spaced nav, ceremonial centred masthead, full-width photographic interlude after the hero, or giant footer wordmark. Do not reconstruct another website's section sequence.
- Give the opening the largest typography; smaller headings and varied layouts give subsequent sections their own rhythm. The work gallery shows two substantial previews on desktop and a next-item glimpse on mobile. Services use broad native disclosure rows. The studio section pairs an original collaboration illustration with personal copy, then three horizontal process steps. Pricing retains clear comparison rows. One forest-green contact chapter closes the page, followed by a large surreal photographic art panel and compact sage footer navigation.
- Interior heroes use a left-aligned heading with supporting copy/actions to the right, stacking naturally on mobile. About uses a smaller coastal image beside studio context. Brief and legal pages keep readable forms and document measures.

- The project brief (`/start-project`, owner request, 28 November 2026) follows 21st.dev `ln-dev7/contact-16`: one centred column of about 31rem with title and short lede, then Name, Email, Message and a full-width action. This is the exception to the left-aligned interior heading. It asks nothing else; a plan chosen on Pricing travels as a hidden value.

- Enquiry emails (owner request, 28 November 2026) mirror that form: a white 496px column, serif title, then plain text; the owner copy shows the fields as bordered boxes. No images, buttons, links beyond the sender’s address, marketing footer or hidden preview padding, which push mail towards Promotions or spam. Always send a matching plain-text part, and never echo typed content in the visitor’s receipt.

## Palette and type

Canvas #f7f7f2; white #ffffff; forest #183c31; ink #202b25; muted #606860; sage #e8eee5; line #d6dbd2. White/off-white dominates. Forest carries primary typography and actions. Melon #b84352 is only a small focus/selection accent.

Geist Serif Triangle regular400 for all h1–h6 and display/wordmark roles, self-hosted from the official font file with OFL in public/fonts. No synthetic bold. DM Sans for body, navigation and controls. Homepage opening type approximately96–112px, section headings44–64px. Interior page titles (owner request, 25 November 2026) are deliberately modest — 40–56px desktop, 34–42px mobile via `--interior-title` with `--interior-top`/`--interior-bottom` padding in `app/globals.css` — so every page other than the homepage gets straight to its content; do not reintroduce oversized interior heroes. Body17–18px, secondary16px, controls15px, notes14px minimum. Avoid unnecessary labels and slogan filler.

1360px content grid, 24px mobile gutters, up to64px desktop gutters. Chapter separation generally72–120px. Controls have3–4px corners. Avoid decorative cards, gradients, pills and invented metrics.

Header88px desktop,80px below900px. The CSS navigation switch and modal resize cleanup share900px. Original W-in-rind logo and wordmark sit at left, with the mark's ink flush to the grid line; concise navigation, a quiet “Pay” text link for existing clients and a clear project action sit at right. Below900px the header holds only the logo and a labelled “Menu” toggle. The mobile menu (owner request, 25 November 2026) is a sheet that unfolds beneath an unmoving header row on the page's own canvas, over a dimmed page: four full pages (Work, Services, Pricing, About) in serif with one-line sans descriptions and an arrow, a small “Already a client?” group (Pay an invoice, Email me, Chat on WhatsApp), and a full-width “Start a project” action. It retains its native dialog, keyboard focus handling, Escape and scrim dismissal, scroll lock and focus restoration. The WhatsApp button follows the page content in the DOM inside an `aside`, and fades in once the visitor scrolls past the opening where scroll timelines are supported.

## Imagery

All content images blend into their surrounding surfaces with transparent edge fades. Use broader fades for the studio illustration, About photograph and confirmation artwork; keep portfolio screenshot fades narrow enough to preserve website details. Shared fade tokens live in globals.css and can be tuned per image container. Logos retain their existing transparent backgrounds and crisp marks. Do not add image-panel borders or shadows that recreate a boxed edge.

The homepage opening uses `fresh-perspective.webp`: a tightly cropped, high-contrast photographic collage of monumental folded-paper planes and a deep architectural passage, printed with coarse forest-green/off-white bitmap grain. The owner rejected the earlier coastal window as too subtle and calm. Keep the opening artwork dense, dark and assertive. Following the owner's media integration request, the artwork fills the right of the entire opening on desktop, fading into the canvas behind the copy, beneath the header and toward the work section. On mobile it spans the viewport below the copy with soft top and bottom fades. Avoid a hard rectangular image panel. The studio section retains its finer engraved illustration of two hands shaping paper.

The owner specifies the actual Nous image treatment for the hero, footer and confirmation: surreal photographic collage, impossible scale, extreme forest-green/off-white contrast and coarse stochastic bitmap dithering. A traditional scenic engraving was explicitly rejected. Here “landscape” means the image's wide format, not a conventional landscape scene. The footer uses a monumental folded-paper form over a surreal geometric horizon, displayed full width at 340–780px tall before the readable navigation. The brief confirmation page uses a distinct oversized paper handoff, with the receipt message and next steps kept clear. Do not copy Nous's palm/orb composition or wordmark overlay. Avoid smooth glossy CGI, scenic postcards and line etching for these panels.

All four generated images are original and contain no watermelons or fruit, logos, UI fragments or text. Use the optimized WebP delivery files and retain source PNGs/prompt records in public/art. Do not substitute them for real portfolio work or present them as documentary photographs.

The existing coastal photograph remains on About only: Cape of Good Hope, Bernd Dittrich, https://unsplash.com/photos/a-view-of-the-ocean-from-the-top-of-a-mountain-YPUSlssQHEA under https://unsplash.com/license . Original logo assets remain unchanged at752:419 proportions.

## Behaviour

Appearance follows `prefers-color-scheme` through CSS and native picture sources, including live system changes and no-JavaScript visits. Keep the light palette as the default and the dark token overrides in `app/globals.css`; do not introduce a saved preference that overrides the system. Separate adaptive `--rind` typography/actions from fixed `--forest` panels and `--on-forest` text. Use media-qualified theme-colour metadata for browser chrome. The header, menu and footer logo select the matching native asset. Form choices, error states, focus and hover states must remain legible in both appearances.

Native scroll, content visible by default, no perpetual motion or scroll hijacking. Retain the existing GSAP/@gsap/react system for menu, directional arrows, control feedback and measured disclosure expansion. Selected content arrivals are restrained. Reduced motion is fully usable. Brand motion restraint overrides generic skill recipes for pinning, physics and automatic slideshows.

The footer uses the owner-supplied artwork video as a silent, inline looping moving image, with `footer-video-poster.jpg` as the still fallback. A single quiet pause/play button sits at the lower left of the artwork (WCAG 2.2.2); it is the only control and the image itself never presents as clickable. Fixed edge fades blend it out of the forest contact chapter on the homepage (the light canvas on interior pages) and into the sage footer navigation. The fades stay fixed while the artwork moves beneath them. Playback pauses offscreen and in hidden tabs; reduced motion keeps it still. The footer artwork retains its explicitly requested hover interaction: a smooth 1.055× zoom and pointer-directed pan up to18px, bounded by the available crop. It restores its exact resting position on pointer leave. Keep the client boundary confined to the artwork; the footer links remain server-rendered. Touch has no hover transform; reduced motion and no-JavaScript views remain static, and the image never presents itself as a clickable control.

Gallery keeps mouse drag, touch scrolling, keyboard arrows/Home/End and previous/next controls. FAQs start closed and expand independently. The contact idea field passes its value to the brief form. Preserve validation, draft retention, success/error flows, country-based currency display, pricing and ownership/cancellation terms.

Semantic links and buttons; visible focus; labels on all fields; skip link and correct heading hierarchy; body contrast≥4.5:1 and large text≥3:1. Controls generally≥44px. Keep the site useful without animation.

## References and provenance

Footer delivery: begin buffering within 1600px of the viewport, while playback still starts only on screen. Reduced motion, data saver and slow (2G/3G) connections keep the still poster. Paths live in `lib/footer-video.ts`: a full-resolution H.264 encode (CRF 27, visually matched to the 24 MB master) for wider screens and a 768px encode for viewports up to 767px. Filenames include a SHA-256 prefix for immutable browser/CDN caching; replacements must use a new content hash.

The reference study spans Minimal Gallery, Siteinspire, Httpster, Landbook, One Page Love and the other supplied galleries. Concrete observations and links are recorded in docs/design-references.md. These inform principles, not copied layouts.

Image prompts: public/art/*.source.json. Font source/licence: public/fonts/README.md and public/fonts/Geist-OFL.txt.
