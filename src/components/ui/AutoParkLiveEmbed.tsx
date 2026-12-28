"use client";

import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";

interface AutoParkLiveEmbedProps {
  url: string;
  title: string;
}

/** Optional toggleable live embed so scrolling stays smooth on desktop and mobile. */
export default function AutoParkLiveEmbed({ url, title }: AutoParkLiveEmbedProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface-elevated)] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface)]/75">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
          <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Interactive Simulator</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono border border-[var(--border-strong)] bg-[var(--surface-elevated)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <Play className="size-3" />
            <span>{open ? "Hide embed" : "Run inline"}</span>
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-[var(--accent)] hover:underline underline-offset-4"
          >
            Full screen <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </div>

      {open ? (
        <div className="relative w-full h-[460px] sm:h-[580px] bg-[#EEF3FB] dark:bg-[#0B1018]">
          <iframe
            src={url}
            title={title}
            sandbox="allow-scripts allow-same-origin"
            className="w-full h-full border-0"
          />
        </div>
      ) : (
        <div className="px-6 py-10 text-center space-y-3">
          <p className="text-sm text-[var(--muted)] max-w-md mx-auto">
            Click <strong className="text-[var(--foreground)] font-medium">Run inline</strong> to load the live 3D parking simulator right here, or open it full screen for the best camera and keyboard controls.
          </p>
        </div>
      )}
    </div>
  );
}
