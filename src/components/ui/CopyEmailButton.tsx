"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { playTick } from "@/lib/sound";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
  label?: string;
  className?: string;
}

export default function CopyEmailButton({
  email,
  label = "Click to copy",
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    playTick("click");
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-[var(--border)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer",
        copied && "border-emerald-600/40 text-emerald-700 dark:text-emerald-400 bg-emerald-500/10",
        className
      )}
    >
      {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
      <span>{copied ? "Copied" : label}</span>
    </button>
  );
}
