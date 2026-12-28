# Plan 005 — Centralize motion tokens across globals.css

- **Commit:** `2026061`
- **Severity:** MEDIUM
- **Category:** Cohesion & Tokens
- **Status:** TODO

## Problem

`src/app/globals.css` currently hardcodes inline durations (`0.16s`, `0.18s`, `0.2s`, `0.22s`, `0.28s`, `0.3s`, `0.35s`) and mixes generic `ease`, `ease-in-out`, and one custom `cubic-bezier(0.22, 1, 0.36, 1)` across 13 rules. Introducing shared motion tokens makes the entire portfolio feel cohesive, crisp, and Swiss-engineered.

## Target File & Current Excerpt

`src/app/globals.css` `:root` (lines 1–16):
```css
:root {
  color-scheme: dark;
  --bg: #0b0c0e;
  --bg-surface: #111317;
  --line: rgba(255, 255, 255, 0.085);
  --line-strong: rgba(255, 255, 255, 0.16);
  --text: #f2f2f0;
  --text-secondary: #9fa4ad;
  --text-muted: #787e88;
  --accent: #4d8eff;

  /* Strictly 3 body font sizes below the hero */
  --text-heading: clamp(1.65rem, 2.8vw, 2.25rem);
  --text-body: 0.96875rem;
  --text-sm: 0.8125rem;
}
```

## Exact Target Change

Add motion tokens to `:root`:
```css
  /* Motion tokens */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --ease-in-out: cubic-bezier(0.45, 0, 0.55, 1);
  --duration-fast: 160ms;
  --duration-base: 220ms;
  --duration-slow: 320ms;
```

Then update these hardcoded transitions in `src/app/globals.css`:
- `.topbar nav a` → `transition: color var(--duration-fast) var(--ease-out);`
- `.nav-cta` → `transition: border-color var(--duration-fast) var(--ease-out), background-color var(--duration-fast) var(--ease-out);`
- `.work-row` → `transition: border-color var(--duration-base) var(--ease-out);`
- `.inline-link` → `transition: color var(--duration-fast) var(--ease-out);`
- `.inline-link span` → `transition: transform var(--duration-fast) var(--ease-out);`
- `.work-visual` → `transition: border-color var(--duration-base) var(--ease-out), transform var(--duration-slow) var(--ease-out);`
- `.portrait-generation-canvas` → `transition: opacity var(--duration-slow) var(--ease-out);`
- `.portrait-generator.phase-complete img` → `transition: opacity var(--duration-base) var(--ease-out);`
- `.portrait-generator.phase-complete .portrait-generation-canvas` → `transition: opacity var(--duration-base) var(--ease-out);`
- `.portrait-scan-overlay` → `transition: opacity var(--duration-base) var(--ease-out);`
- `.tool-card` → `transition: color var(--duration-fast) var(--ease-out);`
- `.copy-email-link` → `transition: color var(--duration-fast) var(--ease-out), border-color var(--duration-fast) var(--ease-out);`
- `.social-links a` → `transition: color var(--duration-fast) var(--ease-out);`

*(Note: `.button-primary`, `.topbar-wrap`, and `@keyframes portrait-scan` are covered by Plans 001, 004, and 003 respectively; use the same tokens there if executed in order.)*

## Ordered Steps

1. Add the 5 CSS custom properties inside `:root` in `src/app/globals.css`.
2. Replace each hardcoded `ease` / duration listed above with the corresponding token.
3. Keep all explicit property lists (never introduce `transition: all`).

## Scope Boundaries

- Only edit `src/app/globals.css`.
- Do not change visual colors, spacing, typography, or `prefers-reduced-motion` rules.

## Verification & Feel-Check

- Run `npm run lint && npm run build`.
- Hover across nav links, work rows, stack items, inline links, copy-email link, and social icons: every transition should share one crisp, snappy deceleration curve with no sluggish `ease` tail.
