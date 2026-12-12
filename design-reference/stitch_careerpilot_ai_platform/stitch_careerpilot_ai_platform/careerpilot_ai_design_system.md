---
name: "CareerPilot AI Design System"
description: "A clean, modern SaaS design system for CareerPilot AI, pairing deep ocean blue and soft indigo accents with airy neutral surfaces and clear typographic hierarchy."
---

## Overview

CareerPilot AI is an AI-powered career guidance platform built for college students preparing to enter the tech workforce. The interface feels calm, trustworthy, and structured—never overwhelming. It balances data-rich readiness metrics, skill gap charts, and learning roadmaps with generous whitespace, rounded cards, and subtle elevation so students can focus on their next concrete step.

The design style is **Corporate / Modern SaaS**: light-first surfaces with soft neutral backgrounds (`#FAF8FF` and `#F2F3FE`), crisp white elevated cards (`#FFFFFF`), deep ocean blue primary actions (`#004369` / `#005B8D`), and soft indigo secondary accents (`#4F46E5` / `#5D5B7D`).

## Colors

The palette pairs a deep ocean blue primary for high-confidence actions and navigation states with an indigo-periwinkle secondary for AI coaching, skill badges, and progress highlights. Soft neutral surfaces keep long study sessions comfortable on the eyes.

- **Primary (`primary` / `primary-container`):** Deep ocean blue for primary CTAs, active navigation indicators, and readiness score highlights.
- **Secondary (`secondary` / `indigo-accent`):** Soft periwinkle and crisp indigo for AI-powered insights, GitHub analysis tags, and roadmap milestones.
- **Neutrals (`surface` / `surface-container-*`):** Airy cool-tinted off-whites (`#FAF8FF`, `#F2F3FE`) for the page canvas and pure white (`#FFFFFF`) for cards.
- **Semantic Status (`success`, `warning`, `error`):** Used strictly for readiness thresholds, streak indicators, skill-gap alerts, and validation states.

```yaml
colors:
  indigo-accent: "#4F46E5"
  on-indigo-accent: "#FFFFFF"
  indigo-soft: "#EEF2FF"
  on-indigo-soft: "#312E81"
  success: "#15803D"
  on-success: "#FFFFFF"
  success-container: "#DCFCE7"
  on-success-container: "#14532D"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  warning-container: "#FEF3C7"
  on-warning-container: "#78350F"
  light:
    primary: "#004369"
    on-primary: "#FFFFFF"
    primary-container: "#005B8D"
    on-primary-container: "#FFFFFF"
    secondary: "#5D5B7D"
    on-secondary: "#FFFFFF"
    secondary-container: "#DAD6FE"
    on-secondary-container: "#2F2D4C"
    tertiary: "#633300"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#844703"
    on-tertiary-container: "#FFFFFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8FF"
    on-background: "#191B23"
    surface: "#FAF8FF"
    surface-dim: "#D8D9E5"
    surface-bright: "#FAF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F3FE"
    surface-container: "#ECEDF9"
    surface-container-high: "#E7E7F3"
    surface-container-highest: "#E1E2ED"
    on-surface: "#191B23"
    surface-variant: "#DDE3EC"
    on-surface-variant: "#41474F"
    outline: "#717880"
    outline-variant: "#C0C7D0"
    inverse-surface: "#2E3039"
    inverse-on-surface: "#EFF0FC"
    inverse-primary: "#95CCFF"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#95CCFF"
    on-primary: "#003352"
    primary-container: "#005B8D"
    on-primary-container: "#A1D1FF"
    secondary: "#C6C2EA"
    on-secondary: "#2F2D4C"
    secondary-container: "#4A4869"
    on-secondary-container: "#E3DFFF"
    tertiary: "#FFB77C"
    on-tertiary: "#4D2600"
    tertiary-container: "#844703"
    on-tertiary-container: "#FFBF8D"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#11131B"
    on-background: "#E1E2ED"
    surface: "#11131B"
    surface-dim: "#11131B"
    surface-bright: "#363942"
    surface-container-lowest: "#0B0E16"
    surface-container-low: "#191B23"
    surface-container: "#1D1F28"
    surface-container-high: "#272A32"
    surface-container-highest: "#32343D"
    on-surface: "#E1E2ED"
    surface-variant: "#41474F"
    on-surface-variant: "#C0C7D0"
    outline: "#8B919A"
    outline-variant: "#41474F"
    inverse-surface: "#E1E2ED"
    inverse-on-surface: "#2E3039"
    inverse-primary: "#156395"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

CareerPilot AI uses **Mulish** for geometric, approachable headlines, **Lato** for highly legible body copy and dashboard labels, and **Source Code Pro** for GitHub repository metrics, code snippets, and tabular numeric readouts.

```yaml
typography:
  display-lg:
    fontFamily: "Mulish"
    fontSize: 48px
    fontWeight: 800
    lineHeight: 56px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Mulish"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 40px
    letterSpacing: -0.25px
  display-sm:
    fontFamily: "Mulish"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.25px
  display-sm-mobile:
    fontFamily: "Mulish"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-lg:
    fontFamily: "Mulish"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Mulish"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: -0.1px
  headline-sm:
    fontFamily: "Mulish"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Mulish"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Lato"
    fontSize: 11px
    fontWeight: 700
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-md:
    fontFamily: "Source Code Pro"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The application uses a responsive **App Shell** on authenticated screens: a persistent `256px` left sidebar on desktop (`lg:`) that collapses into a clean slide-over drawer on mobile/tablet, paired with a sticky `64px` top bar and a fluid `12-column` main workspace capped at `1280px` max width. Marketing, authentication, and onboarding screens use centered single-column or split layouts with generous vertical rhythm.

All spacing follows a strict `4px` / `8px` grid.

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

Hierarchy is established primarily through **tonal surface steps** (`surface` `#FAF8FF` canvas -> `surface-container-low` `#F2F3FE` nested panels -> `surface-container-lowest` `#FFFFFF` primary cards) paired with `1px` low-contrast `outline-variant` borders and ultra-soft ambient shadows (`0 1px 3px rgba(25, 27, 35, 0.04), 0 4px 12px rgba(25, 27, 35, 0.03)`). Heavy drop shadows and decorative accent stripes are avoided.

## Shapes

Cards, inputs, and buttons use approachable, consistent corner radii: `12px` (`md`) or `16px` (`lg`) for dashboard cards, `8px` (`DEFAULT`) for buttons and form inputs, and `full` (`9999px`) for status pills, avatars, and progress bars.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and responsive. Hover states and toggle transitions settle in `120ms`, while drawers and modal panels enter smoothly in `220ms` with a decelerating curve. Nothing loops or bounces.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Encouraging, clear, and practical—like a sharp senior engineer mentoring a junior teammate. Avoid hype or vague buzzwords.
- **Capitalisation:** Sentence case for headings, buttons, navigation items, and form labels; Title Case only for proper product/role names (e.g., "Frontend Engineer").
- **Terminology:** Use "Readiness Score", "Target Role", "Skill Gap", "Learning Streak", and "AI Coach" consistently across every screen.
- **Button labels:** Action-oriented verb phrases ("Start Assessment", "Update Target Role", "Generate Study Plan") rather than "Submit" or "OK".
- **Numbers & metrics:** Always use `tabular-nums` for percentages, scores, streaks, and dates.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
