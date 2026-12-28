# Plan 002 — Make TechFieldScene dt-invariant and pause off-screen

- **Commit:** `2026061`
- **Severity:** HIGH
- **Category:** Performance
- **Status:** TODO

## Problem

In `src/components/TechFieldScene.tsx`:
1. Pointer smoothing uses a fixed per-frame fraction (`pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.05`), so it moves **2× faster on 120Hz displays** than on 60Hz displays.
2. The `requestAnimationFrame` loop recomputes all 2,337 terrain vertices (`57 × 41`) and submits a full WebGL draw call on every frame **even when the hero is scrolled completely off-screen** or the browser tab is backgrounded.

## Target File & Current Excerpt

`src/components/TechFieldScene.tsx` (lines 166–216):
```ts
    const renderFrame = (t: number) => {
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.05;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.05;

      updateGeometry(reducedMotion ? 0 : t);
...
    let raf = 0;
    const animate = (now: number) => {
      renderFrame(now * 0.001);
      raf = requestAnimationFrame(animate);
    };

    if (reducedMotion) {
      renderFrame(0);
    } else {
      raf = requestAnimationFrame(animate);
    }
```

## Exact Target Change

1. Track `isVisible = true` (updated by `IntersectionObserver` on `container` with `{ threshold: 0.01 }`) and `isTabVisible = !document.hidden` (updated by `document.addEventListener("visibilitychange", ...)`).
2. Track `lastNow = performance.now()` and compute `const dt = Math.min((now - lastNow) / 1000, 0.05); lastNow = now;`.
3. Replace `* 0.05` damping with exponential frame-rate-independent smoothing:
   ```ts
   const smoothing = 1 - Math.exp(-3.1 * dt);
   pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * smoothing;
   pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * smoothing;
   ```
   (At 60Hz, `1 - Math.exp(-3.1 / 60) ≈ 0.0503`, matching the current feel exactly while staying identical at 120Hz/144Hz.)
4. Stop scheduling `requestAnimationFrame` when `!isVisible || !isTabVisible || reducedMotion`, and restart cleanly in a single `syncLoop()` helper when visibility returns. Always reset `raf = 0` when stopped so double-loops can never start.
5. Disconnect the `IntersectionObserver` and remove the `visibilitychange` listener inside the `useEffect` cleanup function.

## Ordered Steps

1. Add `lastNow`, `isVisible`, `isTabVisible`, and `startLoop()` / `stopLoop()` helpers in `src/components/TechFieldScene.tsx`.
2. Update `renderFrame(t: number, dt: number)` to use `1 - Math.exp(-3.1 * dt)`.
3. Attach `IntersectionObserver` to `container` and `visibilitychange` to `document`; call `syncLoop()` on both callbacks and on `reducedQuery` changes.
4. Ensure cleanup cancels `raf`, disconnects both observers, and removes all listeners.

## Scope Boundaries

- Do not alter terrain dimensions, colors, camera framing, ring geometry, or fog settings.
- Only modify `src/components/TechFieldScene.tsx`.

## Verification & Feel-Check

- Run `npm run lint && npm run build`.
- In Chrome DevTools Performance tab: record while scrolled to the **Experience** section — confirm `TechFieldScene` produces zero WebGL frames while off-screen.
- Scroll back to top: confirm the lattice resumes seamlessly without a sudden jump (`dt` clamped to `0.05s`).
- Compare pointer parallax feel across 60Hz and 120Hz (or throttle CPU/frames) — damping speed should feel identical.
