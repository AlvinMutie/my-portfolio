"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Github, Globe, X, CheckCircle2 } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { DeckCard } from "@/components/kokonutui/card-stack";
import LenticularCard, { type LenticularFrame } from "@/components/kokonutui/lenticular-card";
import ProjectPreview from "@/components/ui/ProjectPreview";
import StackIconGrid from "@/components/ui/StackIconGrid";
import { PROJECTS, type ProjectItem } from "@/lib/data";

const BASE_PATH = process.env.NODE_ENV === "production" ? "/my-portfolio" : "";

const SHIPPED_FRAMES: LenticularFrame[] = [
  {
    src: `${BASE_PATH}/previews/shuleni.png`,
    title: "Shuleni Advantage",
    detail: "School management & QR gate security",
  },
  {
    src: `${BASE_PATH}/previews/kazini.png`,
    title: "Kazini Advantage",
    detail: "QR + GPS staff attendance platform",
  },
];

/** Uses KokonutUI CardStack's DeckCard format, arranged cleanly in a responsive grid (not stacked). */
function GithubDeckCard({
  card,
  project,
  onSelect,
}: {
  card: DeckCard;
  project: ProjectItem;
  onSelect: (p: ProjectItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(project)}
      className="group text-left w-full h-full flex flex-col overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--surface-elevated)] shadow-xs transition-all duration-300 hover:border-[var(--accent)] hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer"
    >
      <div className="w-full h-44 overflow-hidden border-b border-[var(--border)]">
        {card.art}
      </div>

      <div className="flex-1 flex flex-col justify-between p-5 space-y-4 w-full">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
            <span className={project.accentText}>
              {project.number} · {project.category}
            </span>
            <Github className="size-3.5 opacity-60 group-hover:opacity-100" />
          </div>
          <h3 className="text-lg font-semibold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
            {card.title}
          </h3>
          <p className="text-sm text-[var(--muted)] line-clamp-2 leading-relaxed">
            {card.subtitle}
          </p>
        </div>

        <div className="pt-3 border-t border-[var(--border)] flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[var(--surface)] text-[var(--muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </button>
  );
}

export default function ProjectsPage() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const shipped = PROJECTS.filter((p) => p.status === "Shipped");
  const githubProjects = PROJECTS.filter((p) => p.status === "GitHub");

  const githubCards: { card: DeckCard; project: ProjectItem }[] = githubProjects.map(
    (project) => ({
      project,
      card: {
        id: project.slug,
        title: project.title,
        subtitle: project.outcome,
        art: <ProjectPreview project={project} className="rounded-none border-0 h-full" />,
        description: project.description,
        specs: [
          { label: "Category", value: project.category },
          { label: "Status", value: project.status },
          ...project.tags.slice(0, 3).map((t) => ({ label: "Tech", value: t })),
        ],
      },
    })
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <main className="max-w-6xl mx-auto w-full px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-20 space-y-20 sm:space-y-24">
      {/* Header */}
      <header className="space-y-4 max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          Selected Work [0{PROJECTS.length}]
        </p>
        <h1 className="editorial-serif text-[clamp(2.8rem,6.5vw,4.8rem)] leading-[0.96]">
          Shipped products &amp; GitHub builds.
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
          Tilt the card to flip between my live shipped products, or click any project below to see what it does and the stack behind it.
        </p>
      </header>

      {/* ─── SECTION 1: SHIPPED (KokonutUI LenticularCard) ─── */}
      <section className="space-y-10">
        <div className="flex items-end justify-between border-b border-[var(--border)] pb-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
              01 / Interactive Showcase
            </p>
            <h2 className="editorial-serif text-3xl sm:text-4xl">Shipped</h2>
          </div>
          <span className="font-mono text-xs text-[var(--muted)]">
            0{shipped.length} live
          </span>
        </div>

        <div className="w-full flex flex-col items-center gap-3">
          <LenticularCard
            frames={SHIPPED_FRAMES}
            defaultFrame={0}
            rib={6}
            className="w-full max-w-3xl aspect-[16/10]"
          />
          <p className="font-mono text-[11px] text-[var(--muted)] text-center">
            Move your cursor or use arrow keys to tilt between Shuleni Advantage and Kazini Advantage
          </p>
        </div>

        {/* Clickable metadata rows for description, highlights & tech stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {shipped.map((project) => (
            <div
              key={project.slug}
              className="group rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[var(--accent)] transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-wider">
                  <span className={project.accentText}>
                    {project.number} · {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Live
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="text-left inline-flex items-center gap-2 font-sans text-lg font-semibold text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors cursor-pointer"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight className="size-4 opacity-50 group-hover:opacity-100" />
                </button>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {project.outcome}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[var(--border)]">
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
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="text-[var(--foreground)] hover:text-[var(--accent)] cursor-pointer"
                  >
                    Overview
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline underline-offset-4"
                    >
                      <Globe className="size-3.5" />
                      Site
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SECTION 2: ON GITHUB (CardStack DeckCard layout, well arranged in a grid) ─── */}
      <section className="space-y-10">
        <div className="flex items-end justify-between border-b border-[var(--border)] pb-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
              02 / Open Source Repositories
            </p>
            <h2 className="editorial-serif text-3xl sm:text-4xl">On GitHub</h2>
          </div>
          <span className="font-mono text-xs text-[var(--muted)]">
            0{githubProjects.length} repos
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {githubCards.map(({ card, project }) => (
            <GithubDeckCard
              key={card.id}
              card={card}
              project={project}
              onSelect={setActiveProject}
            />
          ))}
        </div>
      </section>

      {/* ─── SECTION 3: STACK & LANGUAGES ─── */}
      <section id="stack" className="pt-8 space-y-10 border-t border-[var(--border)]">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            03 / Technologies
          </p>
          <h2 className="editorial-serif text-4xl sm:text-5xl">
            Stack &amp; languages
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Hover any icon to reveal the full name. Derived strictly from my public repositories.
          </p>
        </div>

        <StackIconGrid />
      </section>

      {/* ─── PROJECT BRIEF DETAILS MODAL ─── */}
      <AnimatePresence>
        {activeProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeProject.title}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProject(null)}
              className="fixed inset-0 bg-[#1C1917]/55 backdrop-blur-xs"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] shadow-2xl"
            >
              <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-[var(--border)] bg-[var(--surface-elevated)]/95 backdrop-blur-md">
                <div className="flex items-center gap-2.5 text-[11px] font-mono uppercase tracking-wider">
                  <span className="text-[var(--accent)] font-semibold">
                    {activeProject.number} · {activeProject.status}
                  </span>
                  <span className="text-[var(--muted)]">/ {activeProject.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project details"
                  className="p-1.5 rounded-full hover:bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="p-5 sm:p-7 space-y-6">
                <div className="space-y-2">
                  <h2 className="editorial-serif text-3xl sm:text-4xl leading-tight">
                    {activeProject.title}
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
                    {activeProject.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
                    What it does
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {activeProject.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 size-4 text-emerald-600 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
                    Tech stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[var(--border)]">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors"
                    >
                      <Globe className="size-4" />
                      Visit live site
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                    >
                      <Github className="size-4" />
                      Open GitHub repo
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
