"use client";

import { useEffect, useState } from "react";

export function VaultIntro() {
  const [phase, setPhase] = useState<"closed" | "opening" | "gone">("closed");

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem("mi-vault-intro-seen")) {
        const frame = window.requestAnimationFrame(() => setPhase("gone"));
        return () => window.cancelAnimationFrame(frame);
      }
      window.sessionStorage.setItem("mi-vault-intro-seen", "1");
    } catch {
      // The animation still works when storage is unavailable.
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => setPhase("gone"));
      return () => window.cancelAnimationFrame(frame);
    }

    const openTimer = window.setTimeout(() => setPhase("opening"), 500);
    const closeTimer = window.setTimeout(() => setPhase("gone"), 2150);
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(closeTimer);
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div className={`vault-intro ${phase === "opening" ? "is-opening" : ""}`} role="status" aria-label="Opening portfolio">
      <div className="vault-intro-glow" />
      <div className="vault-frame" aria-hidden="true">
        <div className="vault-interior"><span className="vault-star">✦</span></div>
        <div className="vault-door">
          <span className="vault-door-rim" />
          <span className="vault-hub"><i /><b /><em /></span>
          {Array.from({ length: 8 }, (_, index) => <span className="vault-bolt" key={index} style={{ "--bolt-angle": `${index * 45}deg` } as React.CSSProperties} />)}
          <span className="vault-handle" />
        </div>
      </div>
      <div className="vault-intro-copy"><span>MOHAMMED IBRAHIM</span><small>UNLOCKING IDEAS · BUILDING WHAT&apos;S NEXT</small></div>
      <button className="vault-skip" onClick={() => setPhase("gone")}>Skip intro <span aria-hidden="true">↗</span></button>
    </div>
  );
}
