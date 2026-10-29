# Watermelon Web

## Approved identity

Approved by the owner on 29 October 2026, following the full website rebuild. This is the brand to preserve across future website work, proposals, social content and marketing materials. Use [DESIGN.md](DESIGN.md) for the website's implementation rules and [brand/tokens.json](brand/tokens.json) for reusable values.

The character is **warm, considered, independent and quietly confident**. A South African studio with a broad horizon: expressive editorial typography, coastal photography, generous space and a useful, direct interface.

## The visual signature

A large serif proposition over real coastal photography. Warm off-white pages, forest-green accents, soft sage chapters, and fine rules. The work and the words carry the page. Interfaces are precise and welcoming, with motion that feels composed.

The reference blend is intentional: SpaceX's scale and sense of place; Anthropic's editorial typography; OpenAI's direct interface; Poke's warmth. The resulting identity belongs to Watermelon Web. Do not reproduce those brands' logos, copy or distinctive assets.

## Palette

| Role              | Colour           | Value     |
| ----------------- | ---------------- | --------- |
| Main canvas       | Warm off-white   | `#F7F7F2` |
| Primary brand     | Forest           | `#183C31` |
| Text              | Deep green ink   | `#202B25` |
| Secondary text    | Muted green      | `#606860` |
| Quiet section     | Soft sage        | `#E8EEE5` |
| Secondary surface | Pale green       | `#EDF0E9` |
| Raised surface    | White            | `#FFFFFF` |
| Divider           | Soft green-grey  | `#D6DBD2` |
| Strong divider    | Green-grey       | `#BEC8BA` |
| Small accent      | Muted watermelon | `#B84352` |

Off-white is the dominant field. Forest defines the primary actions, mobile menu and footer. Sage creates a change of pace. The watermelon accent is used sparingly for focus, selection and occasional emphasis. Avoid expanding it into large pink backgrounds. Normal text should meet 4.5:1 contrast; display text should meet 3:1.

## Typography

**Instrument Serif, regular 400** is the display voice. Use it for supporting wordmarks, prominent headings and large prices. Never simulate a bold weight. Broad measures, compact but readable leading, and restrained negative tracking are characteristic.

**DM Sans, regular 400 and medium 500** is the supporting voice. Use it for body copy, controls, navigation, labels and captions. Body text generally sits at 17–18px with 1.55–1.7 line height; project captions and feature lists use 16px. Controls and navigation use 15px. Supporting notes have a 14px minimum, including on mobile. Keep these roles consistent instead of adding more small sizes.

Website display sizes are responsive: hero up to 132px, section headings roughly 44–80px, project headings 32–64px. Keep headlines to a few deliberate lines. Do not turn the serif into small interface text.

Fonts are loaded locally through the application's font pipeline in `app/layout.tsx`. Serif fallback: Georgia; sans fallback: system sans-serif.

## Wordmark and marks

The original **W-in-watermelon-rind logo** is the primary mark. Use the existing `public/watermelon-logo-dark.png` and `public/watermelon-logo-light.png` assets, with their 752:419 proportions intact. It appears in the header, menu and footer. On small screens the header uses the mark alone; elsewhere it can sit beside the Instrument Serif wordmark. Use the dark mark on light surfaces and the light mark over dark surfaces and photography.

Leave breathing room around the mark and keep its proportions intact. Never stretch, outline or add a shadow to it. Existing favicon and app icons remain the small-format brand assets.

## Photography and project imagery

Photography should feel spacious, natural and grounded in South Africa: coastline, sea, mist, rock, vegetation and quiet daylight. Prefer a clear composition with room for typography. Use a restrained dark overlay where needed for legibility. Keep the photograph's natural colour character.

The current lead photograph is the Cape of Good Hope Peninsula by Bernd Dittrich, used under the Unsplash licence. Source: https://unsplash.com/photos/a-view-of-the-ocean-from-the-top-of-a-mountain-YPUSlssQHEA. Local file: `public/photography/cape-coast.jpg`.

Portfolio imagery must show real work. Use flat screenshots, consistent crops and descriptive project captions. Projects sit in a compact native-scroll card gallery with consistent crops, a next-card preview and accessible previous/next controls. Do not put them in tilted browsers, decorative device mockups or unrelated coloured mats. No generated imagery is required or authorised for this identity.

## Layout and interface

A generous content width, 24px minimum mobile gutters, clear horizontal alignment and ample space between chapters. Prefer lines and spacing to enclosing every item in a card. Pricing reads as a comparison: description, inclusions, price and one next step.

Controls have modest 4px corners. The brief prompt and inset menu panel use 12px corners. Buttons are legible, labelled and comfortably tappable. The header is transparent over the opening photograph and softly frosted while scrolling. The mobile navigation is a forest-green panel that reveals the site's destinations without taking over the whole screen on a typical phone.

## Motion

Motion is calm and decisive. Use natural deceleration (`cubic-bezier(0.16, 1, 0.3, 1)`) and a faster exit than entrance. Avoid springy bouncing, physics, cursor tricks and animation for every piece of text.

- Controls: 160–240ms for feedback and small icon movement.
- Menu: 280ms arrival, 180ms departure; one unified panel movement; keep lettering at its final scale.
- Portfolio: one 500ms reveal as a preview enters the viewport.
- Selected headings: one 360ms settling motion.
- Studio steps: 360ms movement with 50ms offsets between the three steps.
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
