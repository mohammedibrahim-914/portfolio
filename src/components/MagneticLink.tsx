"use client";

import { useEffect, useRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { createSpring } from "@/lib/d3motion-core.js";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode };

export function MagneticLink({ children, className = "", ...props }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const x = createSpring(0, "follow");
    const y = createSpring(0, "follow");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = performance.now();

    const draw = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      element.style.setProperty("--mag-x", `${x.step(dt).toFixed(2)}px`);
      element.style.setProperty("--mag-y", `${y.step(dt).toFixed(2)}px`);
      if (!x.isSettled() || !y.isSettled()) frame = requestAnimationFrame(draw);
      else frame = 0;
    };
    const wake = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); } };
    const move = (event: PointerEvent) => {
      if (reduced.matches || event.pointerType === "touch") return;
      const rect = element.getBoundingClientRect();
      x.setTarget(Math.max(-14, Math.min(14, (event.clientX - rect.left - rect.width / 2) * 0.22)));
      y.setTarget(Math.max(-10, Math.min(10, (event.clientY - rect.top - rect.height / 2) * 0.22)));
      wake();
    };
    const reset = () => { x.setTarget(0); y.setTarget(0); wake(); };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", reset);
      element.style.removeProperty("--mag-x");
      element.style.removeProperty("--mag-y");
    };
  }, []);

  return <a ref={ref} className={`magnetic-link ${className}`} {...props}>{children}</a>;
}
