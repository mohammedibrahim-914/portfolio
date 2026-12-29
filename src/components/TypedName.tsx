"use client";

import { useEffect, useState } from "react";

const FIRST_NAME = "Mohammed";
const LAST_NAME = "Ibrahim";
const FULL_NAME = `${FIRST_NAME} ${LAST_NAME}`;

export function TypedName() {
  const [characterCount, setCharacterCount] = useState(0);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const frame = window.requestAnimationFrame(() => {
        setCharacterCount(FULL_NAME.length);
        setComplete(true);
      });
      return () => window.cancelAnimationFrame(frame);
    }

    const timer = window.setInterval(() => {
      setCharacterCount((count) => {
        const next = Math.min(count + 1, FULL_NAME.length);
        if (next === FULL_NAME.length) {
          window.clearInterval(timer);
          window.setTimeout(() => setComplete(true), 420);
        }
        return next;
      });
    }, 78);

    return () => window.clearInterval(timer);
  }, []);

  const first = FIRST_NAME.slice(0, Math.min(characterCount, FIRST_NAME.length));
  const lastCount = Math.max(0, characterCount - FIRST_NAME.length - 1);
  const last = LAST_NAME.slice(0, lastCount);

  return (
    <h1 aria-label={FULL_NAME}>
      <span aria-hidden="true" className="typed-name-visual">
        {first}
        <br />
        {last}
        {!complete && <span className="typed-name-cursor" />}
      </span>
    </h1>
  );
}
