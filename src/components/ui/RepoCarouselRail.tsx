"use client";

import { useRef } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Github } from "lucide-react";
import ProjectPreview from "@/components/ui/ProjectPreview";
import type { ProjectItem } from "@/lib/data";

interface RepoCarouselRailProps {
  projects: ProjectItem[];
  onSelect: (project: ProjectItem) => void;
}

/** Flickable horizontal momentum carousel tailored for GitHub repositories
 *  (zero placeholder prices/ratings, pure real repo data). */
export default function RepoCarouselRail({
  projects,
  onSelect,
}: RepoCarouselRailProps) {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    const step = Math.min(340, el.clientWidth * 0.8);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-[11px] text-[var(--muted)]">
          Scroll or swipe to browse {projects.length} public repositories
        </p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll repositories left"
            className="size-9 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll repositories right"
            className="size-9 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] flex items-center justify-center text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      <div
        ref={railRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4 pt-1 -mx-4 px-4 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project) => (
          <button
            key={project.slug}
            type="button"
            onClick={() => onSelect(project)}
            className="group snap-start shrink-0 w-[280px] sm:w-[320px] text-left flex flex-col overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--surface-elevated)] shadow-xs transition-all duration-300 hover:border-[var(--accent)] hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
          >
            <div className="w-full h-44 overflow-hidden border-b border-[var(--border)]">
              <ProjectPreview project={project} className="rounded-none border-0 h-full" />
            </div>

            <div className="flex-1 flex flex-col justify-between p-5 space-y-4 w-full">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
                  <span className={project.accentText}>
                    {project.number} · {project.category}
                  </span>
                  <Github className="size-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-[var(--muted)] line-clamp-2 leading-relaxed">
                  {project.outcome}
                </p>
              </div>

              <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[var(--surface)] text-[var(--muted)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <ArrowUpRight className="size-4 shrink-0 text-[var(--muted)] opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-[var(--accent)]" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
