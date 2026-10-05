---
version: 1
name: Watermelon Web
description: >
  A Silicon Valley product-launch system for a one-person web studio in South Africa.
  Blends Apple's cinematic type scale and quiet chrome, Linear's precision and hairlines,
  Stripe's skewed atmospheric gradient band, Vercel's crisp ink-on-white neutrals and
  Framer/Raycast's white-on-ink pill CTAs. The one loud thing is the "slice": a living
  WebGL gradient in watermelon flesh colours whose lower edge resolves into a pale rind
  and a green rind stripe, so the Stripe band literally reads as a watermelon cut in
  cross-section. Everything around it stays disciplined.

sources:
  - awesome-design-md/apple      # type scale, negative tracking, product-as-hero, quiet chrome
  - awesome-design-md/linear.app # hairline borders, dense precision, surface ladder (dark mode)
  - awesome-design-md/stripe     # skewed gradient band at the top of every page, tabular numerals
  - awesome-design-md/vercel     # ink #1d1d1f primary, mono-free neutral greys, Geist
  - awesome-design-md/framer     # pill CTAs, poster-tight section titles
  - awesome-design-md/raycast    # product screenshots framed as the hero

colors:
  # Light (default)
  canvas: "#fbfbfd"        # Apple parchment, cool. Never cream.
  surface: "#f3f3f6"       # quiet tiles, inputs
  raised: "#ffffff"        # cards that genuinely sit above the canvas
  ink: "#1d1d1f"           # Apple ink. Primary text AND primary button fill.
  ink-2: "#55555c"         # secondary text (7.0:1 on canvas)
  ink-3: "#86868b"         # tertiary, meta only, never body (3.6:1, large text only)
  hairline: "#e4e4e9"
  hairline-strong: "#d2d2d8"
  melon: "#ff3358"         # brand flesh. Gradient, focus ring, small marks. Not for body text.
  melon-ink: "#d1123a"     # melon for text/links on light (5.1:1)
  rind: "#0f8a4e"          # rind green. Gradient + success only.
  rind-pale: "#d9f2c6"     # the pale inner rind stripe
  # Dark (prefers-color-scheme: dark)
  dark-canvas: "#060608"
  dark-surface: "#111114"
  dark-raised: "#17171b"
  dark-ink: "#f5f5f7"
  dark-ink-2: "#a1a1a8"
  dark-hairline: "#232328"
  dark-melon-ink: "#ff5a78"

gradient:
  slice: ["#ff3358", "#ff6a5c", "#ff9a7a", "#ff4f8b", "#ffd2c2"]  # flesh, coral, peach, pink, pale
  rind:  ["#d9f2c6", "#0f8a4e"]                                     # pale rind then green rind

typography:
  family: "Geist (next/font/google), system-ui fallback. One family; hierarchy from size, weight, tracking."
  numerals: "font-variant-numeric: tabular-nums on prices and odometers (Stripe)."
  scale:
    display-xxl: { size: "clamp(3.25rem, 8.4vw, 8.25rem)", weight: 600, leading: 0.92, tracking: "-0.055em" }
    display-xl:  { size: "clamp(2.6rem, 5.6vw, 5.25rem)",  weight: 600, leading: 0.98, tracking: "-0.048em" }
    display-lg:  { size: "clamp(2rem, 3.8vw, 3.5rem)",     weight: 600, leading: 1.04, tracking: "-0.04em" }
    title:       { size: "clamp(1.375rem, 1.9vw, 1.75rem)", weight: 600, leading: 1.15, tracking: "-0.025em" }
    lead:        { size: "clamp(1.1875rem, 1.6vw, 1.4375rem)", weight: 400, leading: 1.45, tracking: "-0.015em" }
    body:        { size: "1.0625rem", weight: 400, leading: 1.6, tracking: "-0.008em" }
    small:       { size: "0.9375rem", weight: 400, leading: 1.5 }
    caption:     { size: "0.8125rem", weight: 500, leading: 1.4 }
  rules:
    - Sentence case everywhere. No all-caps labels, no tracked-out eyebrows.
    - No mono face for labels. No single-word colour/italic accents in headlines.
    - Measure stays under 65ch for body, 20ch for display.

radius:
  rule: "Interactive = full pill. Containers = 28px (lg) / 20px (md). Inputs = 14px. Nothing else."
  pill: 999px
  lg: 28px
  md: 20px
  input: 14px

elevation:
  rule: "Hairline first. Shadows only under real screenshots, tinted to the canvas, never on chrome."
  shot: "0 1px 0 rgba(255,255,255,.6) inset, 0 40px 80px -32px rgba(30,20,40,.28), 0 12px 24px -12px rgba(30,20,40,.16)"

layout:
  container: "min(1240px, 100% - 2 * gutter); gutter = clamp(16px, 4vw, 40px)"
  section-gap: "clamp(96px, 14vw, 180px)"
  alignment: "Left-aligned. Centred only for the closing CTA moment."
  grid: "12 columns on desktop; every multi-column block collapses to one column under 768px."

motion:
  dials: { variance: 7, motion: 7, density: 3 }
  ease: "cubic-bezier(0.16, 1, 0.3, 1)"
  moments:
    - Hero load: headline lines rise from masks, then the screenshot fan settles from a 3D tilt.
    - The slice gradient flows slowly (WebGL). Static single frame under reduced motion.
    - Manifesto paragraph lights word by word with scroll (CSS view timeline).
    - Work cards pin and stack (Motion useScroll).
    - Magnetic pill CTAs on fine pointers.
  rule: "Everything above collapses to static under prefers-reduced-motion."

components:
  button-primary: "ink pill, canvas text, 52px tall, 0 26px padding, arrow icon. Dark mode inverts."
  button-secondary: "transparent pill, hairline-strong border, ink text."
  header: "64px frosted bar (saturate(180%) blur(20px)), hairline bottom border once scrolled."
  card: "raised surface, 1px hairline, radius lg. Used only for pricing and forms."
  screenshot: "real client screenshot inside a minimal browser frame (three dots + domain), radius md, shot shadow."

do:
  - Lead every page with the slice band at the top, skewed -6deg, rind stripes on its lower edge.
  - Let the real client screenshots be the imagery. No stock photos, no fake UI.
  - One CTA label per intent: "Start a project" (contact), "See the work" (portfolio).
  - Keep copy plain and first-person. The studio is one person.

dont:
  - No cream/paper backgrounds, no terracotta, no acid accent on black.
  - No em dashes in visible copy. No middle-dot strings. No numbered eyebrows.
  - No custom cursors, scroll cues, locale/time strips or decorative status dots.
  - No three identical cards in a row.
