# Plan 004 — Stop animating backdrop-filter on the fixed header

- **Commit:** `2026061`
- **Severity:** HIGH
- **Category:** Performance
- **Status:** TODO

## Problem

`.topbar-wrap` transitions `backdrop-filter 0.22s ease` when `.is-scrolled` toggles at `window.scrollY > 24`. Animating blur radius forces repeated full-width compositor blur re-rasterization across the fixed header right on top of the active Three.js hero canvas during the exact scroll moment where smoothness matters most.

## Target File & Current Excerpt

`src/app/globals.css` (lines 60–76):
```css
.topbar-wrap {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 40;
  background: transparent;
  border-bottom: 1px solid transparent;
  transition: background-color 0.22s ease, border-color 0.22s ease, backdrop-filter 0.22s ease;
}

.topbar-wrap.is-scrolled {
  background: rgba(11, 12, 14, 0.82);
  border-bottom-color: var(--line);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
}
```

## Exact Target Change

Place the static `backdrop-filter: blur(14px)` and translucent background on a `::before` pseudo-element at `z-index: -1`, and transition **only** `opacity` (on `::before`) and `border-bottom-color` (on `.topbar-wrap`):
```css
.topbar-wrap {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 40;
  background: transparent;
  border-bottom: 1px solid transparent;
  transition: border-color var(--duration-base, 220ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
}

.topbar-wrap::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: rgba(11, 12, 14, 0.82);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--duration-base, 220ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
}

.topbar-wrap.is-scrolled {
  border-bottom-color: var(--line);
}

.topbar-wrap.is-scrolled::before {
  opacity: 1;
}
```

## Ordered Steps

1. Edit `.topbar-wrap` and `.topbar-wrap.is-scrolled` in `src/app/globals.css` as specified above.
2. Confirm `.topbar` links stay crisp and clickable above `::before` (`z-index: -1` sits cleanly behind `.topbar` inside the fixed header stacking context).

## Scope Boundaries

- Do not touch `src/components/Navbar.tsx` or the `scrollY > 24` threshold.
- Keep `blur(14px)` and `rgba(11, 12, 14, 0.82)` unchanged visually.

## Verification & Feel-Check

- Run `npm run lint && npm run build`.
- Slowly scroll across `y = 24px` over the Three.js wireframe hero: the frosted background should fade in cleanly with zero flicker, stutter, or sudden blur pop.
- Confirm header remains completely transparent at `y = 0` and readable over scrolled prose sections.
