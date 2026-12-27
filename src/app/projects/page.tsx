"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import ProjectPreview from "@/components/ui/ProjectPreview";
import { PROJECTS, type ProjectCategory } from "@/lib/data";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Platforms",
  "Full Stack",
  "AI / ML",
  "Mobile",
  "Systems",
];

export default function ProjectsPage() {
  const [category, setCategory] = useState<ProjectCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const catOk = category === "All" || p.category === category;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.outcome.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catOk && qOk;
    });
  }, [category, query]);

  return (
    <main className="max-w-6xl mx-auto w-full px-5 md:px-10 py-14 md:py-20 space-y-14">
      <div className="space-y-4 max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          Selected Work [0{PROJECTS.length}]
        </p>
        <h1 className="editorial-serif text-5xl sm:text-6xl leading-[0.98]">
          Real products &amp; open-source repos.
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
          Platforms built through Hechlink Ventures alongside public repositories from GitHub.
        </p>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--accent)] text-[var(--accent-foreground)]"
                    : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--accent)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <Search className="size-3.5 text-[var(--muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter projects..."
            className="w-full h-9 pl-9 pr-3.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-xs font-mono outline-none focus:border-[var(--accent)] transition-colors"
          />
        </div>
      </div>

      {/* Visual Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((project) => (
          <div
            key={project.slug}
            className="group rounded-3xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 flex flex-col justify-between space-y-5 hover:border-[var(--border-strong)] transition-all"
          >
            <div className="space-y-4">
              <Link href={`/projects/${project.slug}`} className="block h-52">
                <ProjectPreview project={project} />
              </Link>
              <div className="flex items-center justify-between text-[11px] font-mono">
                <span className="text-[var(--accent)] font-semibold">
                  {project.number} · {project.category}
                </span>
                <span className="px-2.5 py-0.5 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[10px] uppercase">
                  {project.status}
                </span>
              </div>
              <h2 className="editorial-serif text-3xl leading-[1.08]">
                {project.outcome}
              </h2>
              <p className="text-sm text-[var(--muted)]">
                <strong className="text-[var(--foreground)] font-medium">{project.title}</strong> — {project.tagline}
              </p>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-[var(--surface)] text-[var(--muted)]">
                    {tag}
                  </span>
                ))}
              </div>
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-[var(--accent)] shrink-0"
              >
                Open <ArrowUpRight className="size-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Index Table */}
      <section className="pt-6 space-y-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
          Quick Directory [0{PROJECTS.length}]
        </p>
        <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
          {PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4 px-2 hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] transition-colors duration-150"
            >
              <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider font-semibold">
                <ArrowUpRight className="size-3.5" />
                <span className="group-hover:underline underline-offset-4">{project.title}</span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wider opacity-75">
                {project.tags.slice(0, 3).join(", ")} · {project.status}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
