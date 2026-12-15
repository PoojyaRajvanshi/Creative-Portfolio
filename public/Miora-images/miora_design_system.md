---
name: "Miora — Illustrated Journal Design System"
description: "A warm, expressive, sketchbook-inspired design system for Miora, pairing ivory paper surfaces and deep cocoa ink with a nine-emotion visual identity."
---

## Overview

Miora is an emotional well-being and self-reflection platform ("A little space to feel.") designed like a thoughtfully illustrated digital journal and creative sketchbook. The interface feels warm, whimsical yet modern, minimal, calm, and non-judgmental.

- **Audience:** People seeking a calm, private space to write about their feelings, notice emotional patterns over time, reflect with a supportive companion, and access professional or crisis support when needed.
- **Design Style:** Tactile paper minimalism — warm ivory backgrounds (`#FAF9F6`), deep cocoa ink (`#493D40`), expressive serif headings (`Fraunces`), clean readable body copy (`DM Sans`), and sparing handwritten accents (`Caveat`). The nine emotion colours animate the emotion wheel, emotion tags, and pattern visualisations without turning the interface into a clinical or corporate dashboard.

## Colors

The colour system pairs a warm ivory paper ground (`#FAF9F6`) and deep cocoa ink (`#493D40`) with nine exact emotion colours. The nine emotion hex values are preserved verbatim for the emotion wheel, emotion indicators, and visualisations. To maintain WCAG AA legibility, emotion colours are never used as unbordered body-text backgrounds when contrast is low; instead, cards and chips pair `#493D40` text with `#FFFFFF` or `#FAF9F6` surfaces and an emotion colour swatch or border.

```yaml
colors:
  primary: "#493D40"
  on-primary: "#FAF9F6"
  primary-container: "#F1DEE2"
  on-primary-container: "#392D30"
  secondary: "#685B5E"
  on-secondary: "#FAF9F6"
  secondary-container: "#EBE0E1"
  on-secondary-container: "#352F30"
  surface: "#FAF9F6"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#F5F3EE"
  surface-container: "#EDEAE3"
  surface-container-high: "#E4DFD6"
  on-surface: "#493D40"
  on-surface-variant: "#685B5E"
  outline: "#827377"
  outline-variant: "#D4C2C6"
  error: "#BA1A1A"
  on-error: "#FFFFFF"
  error-container: "#FFDAD6"
  on-error-container: "#410002"
  emotion-joy: "#FFF435"
  emotion-anger: "#FE0211"
  emotion-anxiety: "#F4B16B"
  emotion-disgust: "#2DA75E"
  emotion-envy: "#8EE6D8"
  emotion-sadness: "#79B2E9"
  emotion-ennui: "#DD7CFF"
  emotion-fear: "#BDADD4"
  emotion-embarrassment: "#FFA6DC"
```

## Typography

Miora uses a three-font editorial pairing: **Fraunces** for expressive, storybook headings; **DM Sans** for calm, legible interface and journal body text; and **Caveat** sparingly for short handwritten decorative notes and margin annotations.

```yaml
typography:
  display-lg:
    fontFamily: "Fraunces"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Fraunces"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 32px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Fraunces"
    fontSize: 20px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  body-lg:
    fontFamily: "DM Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "DM Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "DM Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "DM Sans"
    fontSize: 15px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "DM Sans"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.2px
  handwritten-md:
    fontFamily: "Caveat"
    fontSize: 22px
    fontWeight: 500
    lineHeight: 28px
    letterSpacing: 0px
```

## Layout & Spacing

Miora uses a **Fixed-Max-Width Container** (`max-w-6xl`, 1152px) on desktop with generous side margins and a **Fluid Single-Column Grid** on mobile. A consistent 4px/8px spacing rhythm ensures journal pages feel airy and unhurried.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is expressed through **tonal paper layering** and **low-contrast ink outlines** rather than heavy drop shadows. Primary page backgrounds sit on `#FAF9F6` (`surface`), secondary panels on `#F5F3EE` (`surface-container-low`), and interactive journal cards or sheets on `#FFFFFF` (`surface-container-lowest`) with `1px` borders in `outline-variant` (`#D4C2C6`).

## Shapes

Corners are soft, organic, and approachable—echoing rounded sketchbook pages and tactile stickers. Buttons use pill radii (`full`), cards use generous rounded corners (`xl` / `lg`), and inputs use `md` radii.

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 14px
  lg: 20px
  xl: 28px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, organic, and unhurried. Wheel segment selection and card hovers respond smoothly without jarring snaps, respecting `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  wheel-select:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, gentle, curious, non-judgmental, and plain-spoken. Avoid clinical jargon, diagnostic claims, and corporate productivity buzzwords.
- **Capitalisation:** Sentence case for headings, buttons, and navigation labels.
- **Button and action labels:** Action-oriented and comforting (e.g., "Write a journal entry", "Save entry", "Analyse my emotions", "Return to journal", "Revoke access").
- **Trust & AI transparency:** Always clarify that AI emotion predictions are not medical diagnoses, and clearly distinguish the current six-class classifier (`joy`, `sadness`, `anger`, `fear`, `love`, `surprise`) from the nine-emotion visual identity.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** preserve all nine emotion HEX values verbatim (`#FFF435`, `#FE0211`, `#F4B16B`, `#2DA75E`, `#8EE6D8`, `#79B2E9`, `#DD7CFF`, `#BDADD4`, `#FFA6DC`).
- **Do** pair every emotion colour with a text label and accessible name—never rely on colour alone.
- **Do** keep Journal saving independent of optional Emotion Analysis.
- **Do** require explicit, revocable consent before sharing journal records with a therapist.
- **Do** keep Help & Resources globally accessible from the main navigation and footer.
- **Don't** reproduce copyrighted film characters, names, or logos—use original illustrated emotion symbols/faces.
- **Don't** claim the six-class classifier predicts all nine wheel emotions, and don't present AI predictions or trends as medical diagnoses.
