# Plan 003 — Compositor-only portrait scan line animation

- **Commit:** `2026061`
- **Severity:** HIGH
- **Category:** Performance
- **Status:** TODO

## Problem

In `src/app/globals.css` (lines 455–474), `@keyframes portrait-scan` animates the CSS `top` property from `-3%` to `103%` infinitely during the drawing/resolving phases of `GenerativePortrait`. Animating `top` triggers layout/paint work on every frame while the 2D `<canvas>` is simultaneously drawing the biometric mesh.

## Target File & Current Excerpt

`src/app/globals.css` (lines 455–474):
```css
.portrait-scan-overlay::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: -3%;
  height: 1.5px;
  background: var(--accent);
  box-shadow: 0 0 10px 1px rgba(77, 142, 255, 0.65);
  animation: portrait-scan 2.4s ease-in-out infinite alternate;
}

.portrait-generator.phase-drawing .portrait-scan-overlay,
.portrait-generator.phase-resolving .portrait-scan-overlay {
  opacity: 1;
}

@keyframes portrait-scan {
  to { top: 103%; }
}
```

## Exact Target Change

Replace `top: -3%` and `@keyframes portrait-scan` with GPU-composited `transform: translate3d(0, ..., 0)` using the overlay's height (`height: 100%` or `top: 0` with `translate3d`):
```css
.portrait-scan-overlay::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 1.5px;
  background: var(--accent);
  box-shadow: 0 0 10px 1px rgba(77, 142, 255, 0.65);
  transform: translate3d(0, -10px, 0);
  animation: portrait-scan 2.4s cubic-bezier(0.45, 0, 0.55, 1) infinite alternate;
}

@keyframes portrait-scan {
  from { transform: translate3d(0, -10px, 0); }
  to { transform: translate3d(0, 442px, 0); }
}
```
Better yet (responsive height for both desktop `460px` and mobile `400px` portrait containers), use `100%` on a wrapper or `top: 0; bottom: 0` with a `::after` height or CSS container height variable `--portrait-scan-travel: 432px` (overridden to `372px` at `@media (max-width: 680px)`):
- Overlay has `inset: 14px` → inner height is `460 - 28 = 432px` on desktop, `400 - 28 = 372px` on mobile.
- `from { transform: translate3d(0, -8px, 0); }`
- `to { transform: translate3d(0, calc(var(--portrait-scan-travel, 432px) + 8px), 0); }`

## Ordered Steps

1. Set `--portrait-scan-travel: 432px;` on `.portrait-scan-overlay` and override it to `372px` inside `@media (max-width: 680px)` where `.about-portrait { height: 400px; }`.
2. Update `.portrait-scan-overlay::after` to use `top: 0;` and `transform` instead of animating `top`.
3. Update `@keyframes portrait-scan` to animate `transform: translate3d(...)` with `cubic-bezier(0.45, 0, 0.55, 1)`.

## Scope Boundaries

- Only touch `.portrait-scan-overlay`, `.portrait-scan-overlay::after`, `@keyframes portrait-scan`, and the `max-width: 680px` rule in `src/app/globals.css`.
- Do not modify `GenerativePortrait.tsx` in this plan.

## Verification & Feel-Check

- Run `npm run lint && npm run build`.
- In Chrome DevTools Performance tab: trigger the portrait reveal (scroll to About on a fresh reload) and confirm **zero Layout / Paint events** from `.portrait-scan-overlay::after`.
- Check both desktop (`1440px`) and mobile (`390×844`): the scan line should travel cleanly from just above the top edge to just below the bottom edge inside the clipped frame.
