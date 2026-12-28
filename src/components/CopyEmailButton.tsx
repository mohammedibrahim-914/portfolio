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
      className="copy-email-link"
      onClick={handleCopy}
      aria-label={`Copy email address ${email}`}
    >
      {copied ? "Copied to clipboard" : email}
    </button>
  );
}
