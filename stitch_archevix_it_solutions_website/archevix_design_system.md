---
name: "Archevix — Crafted in Code"
description: "Architectural dark-mode design system for Archevix IT Solutions, pairing Ink Black and Night Navy surfaces with Archevix Gold accents and Montserrat typography."
---

## Overview

Archevix is an IT solutions partner for small and medium businesses in Kerala, India, delivering websites, e-commerce stores, business automation, custom software, and mobile apps. The interface should feel **trustworthy, modern, calm, and architectural**—never flashy or cluttered.

The visual language is **Minimalist Architectural Dark**: generous whitespace (negative space), crisp `1px` Archevix Gold (`#D5AE72`) borders, subtle `8px–12px` rounded corners, and sharp diagonal line accents inspired by the geometric `AX` mark. Heavy gradients, drop shadows, glassmorphism blurs, and stock-photo clutter are strictly avoided.

## Colors

The primary theme is dark "Gold on Black": **Ink Black** (`#0A0A0A`) as the main page canvas, alternating with **Night Navy** (`#0B121E`) for section rhythm. **Archevix Gold** (`#D5AE72`) is reserved for primary actions, active states, icons, thin `1px` divider lines, and highlights. **Pure White** (`#FFFFFF`) anchors headings, while **Silver Grey** (`#8A8A8A`) carries body and secondary copy. Optional light sections use **Cream** (`#EBE4DA`) with **Archevix Navy** (`#1D4677`) and **Terracotta** (`#A85F40`) accents sparingly.

```yaml
colors:
  archevix-gold: "#D5AE72"
  ink-black: "#0A0A0A"
  pure-white: "#FFFFFF"
  silver-grey: "#8A8A8A"
  archevix-navy: "#1D4677"
  night-navy: "#0B121E"
  terracotta: "#A85F40"
  cream: "#EBE4DA"
  primary: "#D5AE72"
  on-primary: "#0A0A0A"
  primary-hover: "#CBA56A"
  primary-muted: "#432C00"
  surface: "#0A0A0A"
  on-surface: "#FFFFFF"
  surface-alt: "#0B121E"
  on-surface-alt: "#FFFFFF"
  surface-card: "#151C28"
  on-surface-card: "#FFFFFF"
  on-surface-muted: "#8A8A8A"
  on-surface-subtle: "#A5ABBC"
  outline: "#D5AE72"
  outline-subtle: "#2A313E"
  surface-cream: "#EBE4DA"
  on-surface-cream: "#0A0A0A"
  error: "#FFB4AB"
  on-error: "#690005"
```

## Typography

**Montserrat** is the sole typeface across the entire system. Headlines use SemiBold (`600`) or Bold (`700`), body copy uses Regular (`400`), and small labels, eyebrows, and taglines (such as `CRAFTED IN CODE`) use Light (`300`), uppercase, with wide letter-spacing. Bilingual Malayalam copy sits cleanly beneath English titles in Silver Grey (`#8A8A8A`) at a slightly smaller scale.

```yaml
typography:
  display-lg:
    fontFamily: "Montserrat"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Montserrat"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Montserrat"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Montserrat"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Montserrat"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Montserrat"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Montserrat"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Montserrat"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Montserrat"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Montserrat"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Montserrat"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Montserrat"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.5px
  label-md:
    fontFamily: "Montserrat"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 1.5px
  label-sm:
    fontFamily: "Montserrat"
    fontSize: 11px
    fontWeight: 300
    lineHeight: 16px
    letterSpacing: 2.5px
```

## Layout & Spacing

Desktop layouts use a centered **1200px max-width** container on a 12-column grid with `24px` gutters and generous vertical section padding (`80px–96px` on desktop, `48px–64px` on mobile). Mobile layouts (`390px`) collapse multi-column grids to a single column with `20px` horizontal page margins. All spacing follows a strict `4px` / `8px` base rhythm.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 80px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy is achieved through **flat tonal layering and crisp 1px borders**, never drop shadows or backdrop blurs. Primary page sections alternate between Ink Black (`#0A0A0A`) and Night Navy (`#0B121E`). Interactive cards sit on `#151C28` (`surface-card`) or `#0A0A0A` with `1px` borders in `outline-subtle` (`#2A313E`), transitioning to `1px` Archevix Gold (`#D5AE72`) on hover or selection.

## Shapes

Corners are subtle and architectural (`8px` to `12px`), keeping an understated geometric precision. Pills (`9999px`) are reserved for compact toggles (such as the `EN | മലയാളം` language switcher and speed control) and circular icon buttons (such as the voice speaker button).

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 10px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp, calm, and immediate. State transitions on buttons, option cards, and borders animate color and opacity smoothly without layout shifts. During audio playback on the quiz speaker button, vertical sound-wave bars animate scale/opacity gently.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Calm, trustworthy, plain-spoken, and respectful of non-technical business owners in Kerala. Avoid buzzwords ("synergy", "disrupt", "elevate").
- **Capitalisation:** Sentence case for headings, questions, and body copy; uppercase with wide tracking (`label-sm` / `label-md`) for eyebrows and the `CRAFTED IN CODE` tagline.
- **Bilingual Clarity:** When Malayalam appears alongside English in the Service Finder quiz, keep both concise and scannable so owners can read effortlessly in either language.
- **Logo Integrity:** Always place the Archevix `AX` gold icon with the white `ARCHEVIX` wordmark top-left with clear breathing room; never stretch, recolour, or add effects.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Checkbox** → `@components/checkbox.html` — `checkbox-standard`, `checkbox-group`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
