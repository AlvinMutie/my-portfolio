"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface AutoParkLiveEmbedProps {
  url: string;
  title: string;
  /** Compact non-interactive preview mode for index cards. */
  previewOnly?: boolean;
  className?: string;
}

/** Real live embed of the 3D simulator, isolated onto its own GPU layer.
 *  Scrolls smoothly by default; click "Interact" to unlock mouse & keyboard controls. */
export default function AutoParkLiveEmbed({
  url,
  title,
  previewOnly = false,
  className,
}: AutoParkLiveEmbedProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [interactive, setInteractive] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[#ECEFF3] dark:bg-[#0D1117] ${className ?? ""}`}
      style={{ contain: "layout paint style", isolation: "isolate" }}
    >
      <div
        className="relative w-full aspect-[16/10] sm:aspect-[16/9]"
        style={{ transform: "translateZ(0)" }}
      >
        {mounted && (
          <iframe
            src={url}
            title={title}
            loading="lazy"
            tabIndex={previewOnly || !interactive ? -1 : 0}
            sandbox="allow-scripts allow-same-origin allow-forms"
            className={`w-full h-full border-0 bg-[#ECEFF3] dark:bg-[#0D1117] ${
              previewOnly || !interactive ? "pointer-events-none select-none" : ""
            }`}
          />
        )}

        {/* Quiet corner control on the detail page */}
        {!previewOnly && (
          <div className="absolute bottom-3 right-3 z-10 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setInteractive((v) => !v)}
              className="px-3 py-1.5 rounded-md border border-black/15 dark:border-white/20 bg-white/92 dark:bg-[#11100F]/90 text-[11px] font-mono text-[var(--foreground)] backdrop-blur-sm hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              {interactive ? "Release scroll" : "Interact"}
            </button>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md border border-black/15 dark:border-white/20 bg-white/92 dark:bg-[#11100F]/90 text-[11px] font-mono text-[var(--foreground)] backdrop-blur-sm hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              Full screen
              <ArrowUpRight className="size-3" />
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
