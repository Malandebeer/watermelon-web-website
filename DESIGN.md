# Watermelon Web — open horizons

This is Watermelon Web's website implementation. The durable identity is documented in [BRAND.md](BRAND.md). Preserve business facts, prices, working enquiry/payment routes and real portfolio content.

Revised 30 October 2026 at the owner's request: the coastal photograph header and the white-and-green palette stay; the type is now Geist Serif with Geist Sans; the homepage was tightened after an audit against Impeccable, Anthropic's frontend-design skill, Taste Skill and avoid-ai-design.

## Direction

A South African independent studio presented as a photographic, premium experience: one striking coastal opening, then quiet white pages, forest green and real work. The interface is direct and calm; the copy is personal and specific.

## System

- Canvas #ffffff, raised #ffffff, quiet section #f1f5f0, ink #16261d, muted #56625a, forest #183c31, pale forest #eaf1e8, lines #e1e8df / #c9d3c6, control border #7d8a79. Watermelon #b84352 is a small accent for focus rings and text selection only.
- Geist superfamily, used in two roles. **Geist Serif** (self-hosted from Vercel's `geist` package, `public/fonts/geist-serif`, SIL OFL) for headings, prices, statements and the wordmark: a single regular weight, never synthesised bold, tracking -0.02em to -0.05em, leading 0.98–1.04. **Geist Sans** (`@fontsource-variable/geist`) for everything read or clicked: body 17–19px at 400 with 1.55–1.7 leading, labels and controls 15px at 500–600, captions and notes at least 14px. No monospace.
- Running text is set in ink. Muted colour is for captions, notes, terms and hints only.
- Wide 1360px content grid. Gutters 24px mobile, up to 64px desktop. 88–150px between sections.
- Corners: 4px for buttons and controls, 12px for the brief field and form cards. No rounding on full-bleed imagery.
- Actions are forest green with white text; over the photograph the header action is outlined white.

## Homepage

1. **Opening:** full-viewport coastal photograph with a restrained dark gradient, a centred two-line proposition in white, the short description, and the working project-brief field. A bottom strip carries "Independent studio, South Africa" and "Explore the work". The header sits transparent in white over the photograph and frosts once scrolled.
2. **Selected work:** a horizontal gallery of real, flat screenshots with a glimpse of the next card. On phones each card crops to the site's headline area so the work is legible.
3. **Website pricing:** one price board. Each row leads with the price, then the offer and its description, then the next step. Fine rules divide rows. This replaces a separate services list.
4. **Work directly with me:** the person and the three ordered steps on the quiet section colour.
5. **Common questions:** heading left, independent disclosures right.
6. **Close:** a forest-green field with a large invitation, one white action and an email link. The footer sits one tone deeper beneath it.

Inner pages share the header, a pale-forest title band, section headings, the same disclosures and the same close.

## Details

- Arrows appear only on the primary action or on links that leave the site. Text links are plain underlines.
- One disclosure style everywhere: a bare plus that turns to a cross.
- No eyebrows above headings, no pill badges, no decorative numbering, no middle-dot meta strings.
- Theme browser surfaces: selection, caret, scrollbar and form accents come from the palette.

## Motion

- One authored moment on arrival: the opening proposition rises line by line, then the description and brief field (CSS, 760ms, `cubic-bezier(0.16, 1, 0.3, 1)`), so it runs before JavaScript and cannot flash.
- The closing heading rises once as it enters. No other section entrances.
- Interaction motion uses GSAP with @gsap/react contexts: gallery glides on the brand curve (ScrollToPlugin) and yields to any user input, quick mouse flicks advance one card, the progress bar follows the rail, the project-type fill moves with Flip, disclosures expand in 280ms, the mobile menu opens in 280ms and closes in 180ms, arrows nudge the way they point (quickTo).
- No scroll hijacking, pinning, parallax, perpetual effects or autoplay. Reduced motion is static and fully usable. Printing shows all content.

## Photograph

Cape of Good Hope Peninsula, Bernd Dittrich, Unsplash.
https://unsplash.com/photos/a-view-of-the-ocean-from-the-top-of-a-mountain-YPUSlssQHEA
Used under https://unsplash.com/license. Local asset: public/photography/cape-coast.jpg. Credited in the footer.
