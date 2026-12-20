"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

interface ContactCopyButtonProps {
  value: string;
  label: string;
}

export function ContactCopyButton({ value, label }: ContactCopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="inline-flex items-center gap-2">
      <span
        aria-live="polite"
        className={`w-12 text-right font-mono text-[11px] text-[#10B981] transition-opacity duration-150 ${
          copied ? "opacity-100" : "opacity-0"
        }`}
      >
        Copied!
      </span>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? `${label} copied` : `Copy ${label}`}
        className="inline-flex h-7 w-7 items-center justify-center border border-graphite bg-charcoal/50 text-steel transition-colors hover:border-silver hover:text-pearl"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-[#10B981]" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
