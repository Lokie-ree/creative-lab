# Design System — Eurorack / Synth Module

Warm matte faceplate, phosphor green accent, silk-screened labels, scored dividers. **No glow. No border-radius on module UI. No decorative corner screws (omitted by design).**

## Color tokens

Source of truth: `src/lib/colors.ts` → mirrored to CSS custom properties in `src/index.css`. Never hardcode hex in components; never use raw `gray-*` or `text-white` anywhere in `src/`.

| Token | Hex | Use | CSS var |
|---|---|---|---|
| accent.primary | `#7cc87c` | Phosphor green — active elements | `--lab-accent` |
| accent.primaryHover | `#96e496` | Hover | `--lab-accent-hover` |
| accent.primaryMuted | `#4a8a4a` | Muted accent | `--lab-accent-muted` |
| learning.primary | `#f5a623` | Amber — feedback, earned reveals | `--lab-accent-warm`, `--lab-earned` |
| background.primary | `#1e1d1c` | Warm faceplate | `--lab-bg` |
| background.secondary | `#252422` | Surfaces | `--lab-surface` |
| text.primary | `#b8b0a4` | Silk cream | `--lab-text` |
| text.secondary | `#8a847a` | Silk dim | `--lab-text-muted` |
| ghost | `#7a746a` | Target / locked elements | `--lab-ghost` |
| success | `#5a7a5a` | Earthy green | `--lab-success` |
| danger | `#8a4a4a` | Muted red (rare — see pedagogy: no error states for learning) | `--lab-danger` |
| screw.* | `#4a4844` / `#3a3836` / `#1a1918` | Border / bg / slot | `--lab-screw-*` |
| led.* | `#3e5e3e` / `#3a3632` | Completed / upcoming borders | `--lab-led-*` |

Semantic intent: accent = active, success = completion, danger = destructive only, learning amber = discovery moments.

## Fonts

- **Display & body:** Inter Tight — `--font-display`, `--font-body`. Silk-screen labels, UI text.
- **Data:** JetBrains Mono — `--font-data`. Numeric readouts, formulas, coordinates, anything monospace.

## Utility classes (`src/index.css`)

- `lab-silk` — silk-screen label: uppercase, 9px, 0.15em tracking, font-semibold. **Composable — does NOT set font-family.** Always pair: `lab-silk lab-display-font` or `lab-silk lab-data-font`.
- `lab-display-font` / `lab-data-font` — font-family utilities. Use these, never inline `font-[family-name:...]`.
- Tracking scale: `0.2em` (micro-labels ≤8px) · `0.15em` (standard 9px) · `0.1em` (buttons ≥10px).
- Interactive elements always get explicit `duration-150` transitions.

## Tailwind CSS 4 conventions

- Spacing: standard scale (`p-2`, `gap-3`, `m-4`).
- Colors: **parentheses syntax** — `bg-(--lab-bg)`, `text-(--lab-accent)` — NOT `bg-[var(--lab-accent)]`.
- Responsive: mobile-first (`text-sm sm:text-base md:text-lg`).
- shadcn/ui (new-york style) for primitives; reuse `@/components/ui` before inventing.

## Layout & journey conventions

- Navigation flow: Hero → Course Hub → Constellation (by course) → Module. Escape = back from modules; Celebration modal on completion.
- CourseHub / Constellation: 2-row layout — `h-12 shrink-0` header (back button in flow) + `flex-1 justify-center` content (`h-dvh`).
- Scored dividers between sections: `border-(--lab-border)`.
- Touch targets ≥ 44px on mobile (StatusStrip precedent).
- Phone detection convention: `Math.min(innerWidth, innerHeight) < 500`.

## Motion rules

- 60fps or instant — no jank, ever.
- R3F for continuous/synchronized motion; SVG for static/simple graphics.
- GSAP drives reveal animations (`interpolateReveal` pattern, t=0→1 per transformation type); Motion (framer) for UI-level transitions.
