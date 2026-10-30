# Watermelon Web — open horizons

This is Watermelon Web's approved brand direction, confirmed by the client on 29 October 2026. The durable identity is documented in [BRAND.md](BRAND.md); this file governs its website implementation. Preserve business facts, prices, working enquiry/payment routes and real portfolio content. The old layout is not a visual constraint.

## Direction

A South African independent studio presented as a photographic, editorial experience. SpaceX supplies the full-viewport sense of place and decisive chapter changes; Poke supplies approachable language and an inviting first action; Anthropic supplies expressive serif typography and reading rhythm; OpenAI supplies the direct project-brief entry and understated interface.

## System

- Canvas #f7f7f2, raised #ffffff, ink #202b25, muted #606860, forest #183c31, soft sage #e8eee5, line #d6dbd2. Melon #b84352 is a small accent, never a background stripe.
- Instrument Serif, regular 400, for display and editorial headings. DM Sans for body, navigation and controls. No simulated bold on the serif. Display 56–132px, leading 0.96–1.08, tracking -0.025em. Body 17–20px with 1.55–1.7 leading; captions and feature lists 16px, controls 15px, supporting notes at least 14px even on mobile.
- Wide 1360px content grid. Gutters 24px mobile / 48px desktop. Full-bleed photography and colour chapters. Content uses 100–150px vertical separation.
- First viewport: coastal photograph, centred two-line serif proposition, concise description, functional project-brief entry. No portfolio mockups, gradients, badges or metrics in the opening.
- Real project screenshots sit flat, without browser chrome or 3D tilts. A compact horizontal gallery with native scroll snapping, a glimpse of the next card, mouse dragging, keyboard navigation and 44px previous/next controls. No automatic advancement. Let the real work supply its own colour; no decorative coloured mats.
- Services are a native accordion. Pricing is a set of comparison rows, not cards. The homepage uses a compact overview with modest prices and links to full inclusions on the pricing page; subscription terms remain visible. Closing contact is a large typographic invitation. Footer is quiet and compact.
- Corners: 4px for controls, 12px for the brief field, no rounding on full-bleed imagery. Pills are not the default.
- Restore and retain the original W-in-watermelon-rind logo in the header, menu and footer. Use the existing dark/light PNG assets, preserving their proportions. The mobile header may use the mark alone.
- Keep lower-page headings direct and specific. Omit redundant descriptions and repeated category labels; larger body text needs room to breathe.
- Navigation floats directly over the hero in white, switching to a translucent warm surface with a soft 20px backdrop blur on scroll. Interior pages use that same frosted treatment. The mobile menu is an inset forest-green panel with a soft scrim, a 280ms opening and a faster 180ms close.
- Native scroll. Routine feedback takes 160–240ms. The menu is the focal motion sequence; selected project images settle once on entry (500ms), selected headings use restrained 360ms movement, and studio steps sequence over 460ms. Content already in view on arrival stays still. Animate translation and subtle opacity, without cropping previews or scaling menu text. Disclosures expand independently in 280ms so opening one never removes content above the control. Use GSAP with @gsap/react contexts and ScrollTrigger, as requested by the client on 30 October 2026. Keep content visible by default. Use a bounded menu-link sequence, directional arrow feedback, press responses, animated navigation underlines, and measured disclosure expansion. Interruption starts from the current frame; route changes and motion-preference changes clean up effects. No scroll hijacking, perpetual effects, page-scale blur, automatic slideshows or physics. Reduced motion is static and fully usable. The approved typography, layout and motion restraint override generic skill recipes for pinning, scaling, parallax and physics.
- Photography may establish the South African setting. Use licensed real photographs with source recorded. Do not generate images. Never fabricate client work or testimonials.

## References

https://www.spacex.com/
https://openai.com/
https://www.anthropic.com/
https://poke.com/

## Photograph

Cape of Good Hope Peninsula, Bernd Dittrich, Unsplash.
https://unsplash.com/photos/a-view-of-the-ocean-from-the-top-of-a-mountain-YPUSlssQHEA
Used under https://unsplash.com/license. Local asset: public/photography/cape-coast.jpg.
