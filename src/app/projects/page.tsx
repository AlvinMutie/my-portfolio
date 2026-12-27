"use client";

import Link from "next/link";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import ProjectPreview from "@/components/ui/ProjectPreview";
import StackIconGrid from "@/components/ui/StackIconGrid";
import { PROJECTS, type ProjectItem } from "@/lib/data";

function GalleryBanner({ project }: { project: ProjectItem }) {
  return (
    <article className="group space-y-4">
      <Link
        href={`/projects/${project.slug}`}
        className="block rounded-3xl overflow-hidden border border-[var(--border)] transition-all duration-500 hover:border-[var(--border-strong)] hover:-translate-y-1 hover:shadow-lg"
      >
        <div className="h-[260px] sm:h-[340px] md:h-[400px] w-full">
          <ProjectPreview
            project={project}
            className="rounded-none border-0 p-7 sm:p-10"
          />
        </div>
      </Link>

      {/* Linda Jolly style metadata bar: crisp uppercase title left, muted discipline line & quick link right */}
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 px-1">
        <div className="space-y-1">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 font-sans text-sm sm:text-base font-semibold uppercase tracking-wide text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors"
          >
            <span>{project.title}</span>
            <ArrowUpRight className="size-4 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </Link>
          <p className="text-sm text-[var(--muted)]">
            {project.outcome} · {project.category}
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0 font-mono text-[11px] uppercase tracking-wider">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--accent)] hover:underline underline-offset-4"
            >
              <Globe className="size-3.5" />
              Live
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
            >
              <Github className="size-3.5" />
              Repo
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  const shipped = PROJECTS.filter((p) => p.status === "Shipped");
  const githubRepos = PROJECTS.filter((p) => p.status === "GitHub");

  return (
    <main className="max-w-5xl mx-auto w-full px-5 md:px-10 py-14 md:py-20 space-y-24">
      {/* Gallery Header */}
      <header className="space-y-4 max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          Selected Work [0{PROJECTS.length}]
        </p>
        <h1 className="editorial-serif text-5xl sm:text-6xl md:text-7xl leading-[0.96]">
          Shipped products &amp; GitHub builds.
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
          Split between live products in production and public repositories on GitHub.
        </p>
      </header>

      {/* ─── SECTION 1: SHIPPED ─── */}
      <section className="space-y-12">
        <div className="flex items-end justify-between border-b border-[var(--border)] pb-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
              01 / Live in Production
            </p>
            <h2 className="editorial-serif text-3xl sm:text-4xl">Shipped</h2>
          </div>
          <span className="font-mono text-xs text-[var(--muted)]">
            0{shipped.length} projects
          </span>
        </div>

        <div className="space-y-16">
          {shipped.map((project) => (
            <GalleryBanner key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* ─── SECTION 2: ON GITHUB ─── */}
      <section className="space-y-12">
        <div className="flex items-end justify-between border-b border-[var(--border)] pb-4">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
              02 / Open Source &amp; Experiments
            </p>
            <h2 className="editorial-serif text-3xl sm:text-4xl">On GitHub</h2>
          </div>
          <span className="font-mono text-xs text-[var(--muted)]">
            0{githubRepos.length} repositories
          </span>
        </div>

        <div className="space-y-16">
          {githubRepos.map((project) => (
            <GalleryBanner key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* ─── SECTION 3: STACK & LANGUAGES (Icon hover expand) ─── */}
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
    </main>
  );
}
