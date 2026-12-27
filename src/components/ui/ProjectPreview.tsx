import type { ProjectItem } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function ProjectPreview({
  project,
  className,
}: {
  project: ProjectItem;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full h-full min-h-[190px] overflow-hidden rounded-2xl border border-[var(--border)] flex items-center justify-center p-5 transition-colors",
        project.accentBg,
        className
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain opacity-70" />

      <div className="relative z-10 w-full flex items-center justify-center">
        {project.previewType === "canvas" && (
          <div className="relative w-full max-w-[300px] h-[150px]">
            <svg viewBox="0 0 300 150" className="w-full h-full text-[var(--accent)]/40" fill="none">
              <path d="M58 40 C120 40, 120 75, 165 75" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
              <path d="M84 114 C128 114, 128 75, 165 75" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            <div className="absolute left-0 top-5 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-zinc-900/95 border border-[var(--border)] shadow-xs text-[10px] font-mono">
              Node A
            </div>
            <div className="absolute left-6 bottom-5 px-3 py-1.5 rounded-lg bg-white/95 dark:bg-zinc-900/95 border border-[var(--border)] shadow-xs text-[10px] font-mono">
              IndexedDB
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 px-3.5 py-2.5 rounded-xl bg-[#1D4ED8] text-white shadow-md text-[10px] font-mono font-medium transition-transform duration-500 group-hover:scale-105">
              CRDT Sync • 60fps
            </div>
          </div>
        )}

        {project.previewType === "agent" && (
          <div className="w-full max-w-[280px] rounded-xl bg-white/95 dark:bg-zinc-900/95 border border-[var(--border)] p-4 shadow-sm font-mono text-[10px] space-y-2.5">
            <div className="flex justify-between text-[var(--muted)]">
              <span>aura://plan</span>
              <span className={project.accentText}>running</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-lg bg-amber-500/10 text-amber-800 dark:text-amber-300">
              ✓ Indexed 14 repo modules
            </div>
            <div className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-800 dark:text-emerald-300">
              ✓ Scoped diff plan ready
            </div>
            <div className="h-2 w-3/4 rounded-full bg-black/10 dark:bg-white/10" />
          </div>
        )}

        {project.previewType === "telemetry" && (
          <div className="w-full max-w-[280px] rounded-xl bg-white/95 dark:bg-zinc-900/95 border border-[var(--border)] p-4 shadow-sm space-y-3">
            <div className="flex justify-between text-[10px] font-mono">
              <span className="text-[var(--muted)]">p95 throughput</span>
              <span className="text-emerald-700 dark:text-emerald-400 font-semibold">18.4k req/s</span>
            </div>
            <div className="flex items-end gap-1.5 h-16">
              {[36, 54, 42, 70, 58, 86, 68, 94, 62, 80, 90, 52].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-xs bg-teal-600/35 dark:bg-emerald-400/45 group-hover:bg-teal-600/75 transition-colors"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        )}

        {project.previewType === "motion" && (
          <div className="flex items-center gap-3">
            <div className="size-16 rounded-2xl bg-white/95 dark:bg-zinc-900/95 border border-[var(--border)] -rotate-6 flex items-center justify-center font-mono text-[10px] transition-transform duration-300 group-hover:-rotate-12">
              spring()
            </div>
            <div className="size-20 rounded-2xl bg-indigo-600 text-white shadow-md flex flex-col items-center justify-center font-mono text-[11px] font-semibold transition-transform duration-300 group-hover:scale-105">
              <span>24+</span>
              <span className="text-[9px] opacity-80">parts</span>
            </div>
            <div className="size-16 rounded-2xl bg-white/95 dark:bg-zinc-900/95 border border-[var(--border)] rotate-6 flex items-center justify-center font-mono text-[10px] transition-transform duration-300 group-hover:rotate-12">
              a11y
            </div>
          </div>
        )}

        {project.previewType === "commerce" && (
          <div className="grid grid-cols-2 gap-3 w-full max-w-[270px]">
            {[
              { name: "Canvas Tote", price: "KES 2,800" },
              { name: "Studio Mug", price: "KES 1,450" },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-xl bg-white/95 dark:bg-zinc-900/95 border border-[var(--border)] p-2.5 space-y-2 shadow-xs"
              >
                <div className="h-14 rounded-lg bg-amber-600/15" />
                <div className="text-[10px]">
                  <p className="font-semibold">{item.name}</p>
                  <p className="font-mono text-amber-700 dark:text-amber-400">{item.price}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {project.previewType === "notes" && (
          <div className="w-full max-w-[270px] rounded-xl bg-white/95 dark:bg-zinc-900/95 border border-[var(--border)] p-4 shadow-sm font-mono text-[10px] space-y-2">
            <p className="text-[var(--muted)]"># field-notes.md</p>
            <p>
              Linked to <span className="text-[var(--accent)]">[[local-first]]</span>
            </p>
            <span className="inline-block px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] text-[9px]">
              coming soon
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
