# Watermelon Web

## Approved identity

Approved by the owner on 29 October 2026, following the full website rebuild. Revised on 30 October 2026 at the owner's request: pure white and forest green, the coastal photograph kept as the signature opening, and the Geist superfamily (Geist Serif for headings, Geist Sans for reading). This is the brand to preserve across future website work, proposals, social content and marketing materials. Use [DESIGN.md](DESIGN.md) for the website's implementation rules and [brand/tokens.json](brand/tokens.json) for reusable values.

The character is **premium, considered, independent and quietly confident**. A South African studio with a broad horizon: one striking coastal photograph, crisp white pages, forest green, precise typography and a useful, direct interface.

## The visual signature

A large serif proposition in white over real coastal photography. Pure white pages, forest-green actions and a forest-green close, pale green chapters, and fine rules. The work and the words carry the page. Interfaces are precise and welcoming, with motion that feels composed.

The reference blend is intentional: SpaceX's scale and sense of place; Anthropic's editorial typography; OpenAI's direct interface; Poke's warmth. The resulting identity belongs to Watermelon Web. Do not reproduce those brands' logos, copy or distinctive assets.

## Palette

| Role              | Colour           | Value     |
| ----------------- | ---------------- | --------- |
| Main canvas       | White            | `#FFFFFF` |
| Primary brand     | Forest           | `#183C31` |
| Footer            | Deep forest      | `#12302A` |
| Text              | Deep green ink   | `#16261D` |
| Secondary text    | Muted green      | `#56625A` |
| Quiet section     | Pale green       | `#F1F5F0` |
| Title band        | Pale forest      | `#EAF1E8` |
| Divider           | Soft green-grey  | `#E1E8DF` |
| Strong divider    | Green-grey       | `#C9D3C6` |
| Small accent      | Muted watermelon | `#B84352` |

White is the dominant field. Forest defines the primary actions, the mobile menu, the closing field and the footer. Pale green creates a change of pace. The watermelon accent is used only for focus and selection. Avoid expanding it into large pink backgrounds. Normal text should meet 4.5:1 contrast; display text should meet 3:1.

## Typography

The **Geist superfamily** by Vercel, used mindfully in two roles. No monospace.

- **Geist Serif** is the display voice: headings, large prices, statements and the wordmark. It has one regular weight; never simulate bold. Tracking -0.02em to -0.05em, leading 0.98–1.04. Hero up to about 116px; section headings about 32–52px; the close up to about 136px. Keep headlines to two or three lines. Self-hosted from `public/fonts/geist-serif` (SIL OFL 1.1, licence beside the file) and preloaded.
- **Geist Sans** is the reading and interface voice: body 17–19px at 400 with 1.55–1.7 leading, set in ink; labels and controls 15px at 500–600; captions and notes at least 14px, including on mobile. Loaded from `@fontsource-variable/geist`.

Fallbacks: Georgia for the serif, the system sans-serif stack for Geist Sans.

## Wordmark and marks

The original **W-in-watermelon-rind logo** is the primary mark. Use the existing `public/watermelon-logo-dark.png` and `public/watermelon-logo-light.png` assets, with their 752:419 proportions intact. It appears in the header, menu and footer. On small screens the header uses the mark alone; elsewhere it can sit beside the Geist Serif wordmark. Use the dark mark on light surfaces and the light mark over dark surfaces and photography.

Leave breathing room around the mark and keep its proportions intact. Never stretch, outline or add a shadow to it. Existing favicon and app icons remain the small-format brand assets.

## Photography and project imagery

Photography should feel spacious, natural and grounded in South Africa: coastline, sea, mist, rock, vegetation and quiet daylight. Prefer a clear composition with room for typography. Use a restrained dark overlay where needed for legibility. Keep the photograph's natural colour character.

The current lead photograph is the Cape of Good Hope Peninsula by Bernd Dittrich, used under the Unsplash licence. Source: https://unsplash.com/photos/a-view-of-the-ocean-from-the-top-of-a-mountain-YPUSlssQHEA. Local file: `public/photography/cape-coast.jpg`.

Portfolio imagery must show real work. Use flat screenshots, consistent crops and descriptive project captions. Projects sit in a compact native-scroll card gallery with consistent crops, a next-card preview and accessible previous/next controls. Do not put them in tilted browsers, decorative device mockups or unrelated coloured mats. No generated imagery is required or authorised for this identity.

## Layout and interface

A generous content width, 24px minimum mobile gutters, clear horizontal alignment and ample space between chapters. Prefer lines and spacing to enclosing every item in a card. Pricing reads as a price board: the price leads, then the offer, its description and one next step. Arrows appear only on the primary action or on links that leave the site.

Controls have modest 4px corners. The brief prompt, form cards and inset menu panel use 12px corners. Buttons are legible, labelled and comfortably tappable. The header is transparent over the opening photograph and softly frosted while scrolling. The mobile navigation is a forest-green panel that reveals the site's destinations without taking over the whole screen on a typical phone.

## Motion

Motion is calm and decisive. Use natural deceleration (`cubic-bezier(0.16, 1, 0.3, 1)`) and a faster exit than entrance. Avoid springy bouncing, physics, cursor tricks and animation for every piece of text.

- Arrival: one sequence on the opening only. The proposition rises line by line, then the description and brief field (760ms).
- Close: the closing heading rises once as it enters. No other section entrances.
- Controls: 160–240ms for feedback; arrows nudge the way they point.
- Gallery: glides on the brand curve and yields to any user input.
- Menu: 280ms arrival, 180ms departure; one unified panel movement; keep lettering at its final scale.
- Reduced motion: direct state changes, complete visible content and native scrolling.

Scroll stays native. An effect runs once per arrival, and the page remains useful without JavaScript. Meaningful content must never rely on animation to become accessible.

## Voice

Write as one capable person speaking to another. Use first person when explaining the studio's work, and speak directly to the business owner. The language is clear, friendly and specific. Confidence comes from explaining what happens next.

Approved examples from the website:

- “A fresh perspective. A better website.”
- “Thoughtful websites and useful web apps.”
- “What would you like to build?”
- “A starting point. We’ll work out the details together.”
- “Selected work”
- “What I build”
- “Work directly with me”

Use clear section titles and plain descriptions of services and real deliverables. A heading does not automatically need an introductory paragraph: add supporting copy only when it brings useful information. Avoid slogan fragments such as “A person. Not a process.” and “A little more clarity.” Say each idea once. Avoid agency jargon, inflated claims, fake testimonials and vague promises. Support and legal copy should be especially direct and calm. Preserve factual pricing, ownership and cancellation terms from `data/site.ts` and `data/legal.ts`.

## Maintaining the identity

Future refinement should strengthen this visual world. Keep the approved fonts, palette, photographic direction and personal voice. New pages should feel like part of the same studio. A change to the fundamental identity requires an explicit new direction from the owner.

Canonical implementation: `app/globals.css`, `app/layout.tsx`, `components/site-header.module.css`, `components/site-footer.module.css`, and the section styles governed by `DESIGN.md`.
