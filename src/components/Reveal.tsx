"use client";

import { useEffect, useRef } from "react";
import { createSpring } from "@/lib/d3motion-core.js";

export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const element: HTMLDivElement = node;
    element.classList.add("reveal-ready");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      element.style.setProperty("--reveal-progress", "1");
      element.classList.add("reveal-visible");
      return;
    }

    const progress = createSpring(0, "soft");
    let frame = 0;
    let previous = performance.now();
    let started = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true;
        progress.setTarget(1);
        observer.disconnect();
        frame = requestAnimationFrame(tick);
      }
    }, { threshold: 0.12 });

    function tick(now: number) {
      const dt = Math.min((now - previous) / 1000, 1 / 30);
      previous = now;
      const value = progress.step(dt);
      element.style.setProperty("--reveal-progress", value.toFixed(4));
      if (progress.isSettled()) {
        element.style.setProperty("--reveal-progress", "1");
        element.classList.add("reveal-visible");
        return;
      }
      frame = requestAnimationFrame(tick);
    }

    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className={`reveal ${className}`}>{children}</div>;
}
