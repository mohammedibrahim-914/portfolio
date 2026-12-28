# Plan 001 — Stop CSS from fighting MagneticLink spring transform

- **Commit:** `2026061`
- **Severity:** HIGH
- **Category:** Physicality & Interruptibility
- **Status:** TODO

## Problem

`.button-primary` declares `transition: opacity 0.18s ease, transform 0.18s ease;`. When wrapped by `MagneticLink`, the JS spring updates `--mag-x` and `--mag-y` on every `requestAnimationFrame` tick, driving `transform: translate3d(var(--mag-x, 0), var(--mag-y, 0), 0)`. CSS re-interpolates each spring step over `180ms`, creating sluggish double-easing and spring lag.

## Target Files & Current Excerpts

1. `src/app/globals.css` (lines 211–217):
```css
  cursor: pointer;
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.button-primary:hover {
  opacity: 0.9;
}
```

## Exact Target Change

Replace line 212 in `src/app/globals.css`:
```css
  transition: opacity var(--duration-fast, 160ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));
```
Remove `transform` from `.button-primary`'s CSS transition so `MagneticLink`'s `follow` spring (`stiffness: 900, damping: 50`) owns `transform` exclusively.

## Ordered Steps

1. Open `src/app/globals.css` and locate `.button-primary` (around line 198–217).
2. Change `transition: opacity 0.18s ease, transform 0.18s ease;` to `transition: opacity var(--duration-fast, 160ms) var(--ease-out, cubic-bezier(0.22, 1, 0.36, 1));`.
3. Do **not** modify `src/components/MagneticLink.tsx` or `.magnetic-link` in this plan.

## Scope Boundaries

- Only touch `.button-primary` in `src/app/globals.css`.
- Do not change button colors, padding, radius, or spring stiffness/damping.

## Verification & Feel-Check

- Run `npm run lint && npm run build`.
- Hover the hero **Explore work →** and contact **Email Mohammed →** buttons with a mouse and sweep rapidly left/right: the button should track immediately with zero rubbery trail.
- Move the pointer off suddenly: it should snap back smoothly on the spring curve with no stutter.
