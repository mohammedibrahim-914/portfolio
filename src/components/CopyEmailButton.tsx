"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className={`button button-ghost ${copied ? "copied" : ""}`}
      onClick={handleCopy}
      aria-label={`Copy email address ${email}`}
    >
      <span className="copy-icon" aria-hidden="true">{copied ? "✓" : "⧉"}</span>
      {copied ? "Copied email" : email}
    </button>
  );
}
