"use client";

import { useEffect, useState } from "react";
import { MagneticLink } from "@/components/MagneticLink";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`topbar-wrap ${scrolled ? "is-scrolled" : ""}`}>
      <div className="topbar">
        <a className="wordmark" href="#home" aria-label="Mohammed Ibrahim, home">
          Mohammed Ibrahim
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#stack">Stack</a>
          <a href="#experience">Experience</a>
          <a href="#research">Research</a>
        </nav>
        <MagneticLink className="nav-cta" href="#contact">
          Contact
        </MagneticLink>
      </div>
    </header>
  );
}
