import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import ProjectPreview from "@/components/ui/ProjectPreview";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return { title: project.title, description: project.tagline };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const idx = PROJECTS.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = PROJECTS[idx];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <main className="max-w-4xl mx-auto w-full px-5 md:px-10 py-14 md:py-20 space-y-12">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
      >
        <ArrowLeft className="size-3.5" /> Back to work
      </Link>

      <header className="space-y-5">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
          <span className="text-[var(--accent)] font-semibold">
            {project.number} · {project.category}
          </span>
          <span className="px-2.5 py-0.5 rounded-full border border-[var(--border)] bg-[var(--surface)]">
            {project.status}
          </span>
        </div>

        <h1 className="editorial-serif text-5xl sm:text-6xl leading-[0.98]">
          {project.outcome}
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed max-w-2xl">
          <strong className="text-[var(--foreground)] font-semibold">{project.title}:</strong> {project.description}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[var(--espresso)] dark:bg-[#F5F2EB] text-[#FDFCF8] dark:text-[#11100F] hover:bg-[var(--accent)] transition-colors"
            >
              Visit live site <ArrowUpRight className="size-4" />
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border border-[var(--border-strong)] hover:border-[var(--accent)] transition-colors"
            >
              <Github className="size-4" /> View repository
            </a>
          )}
        </div>
      </header>

      <div className="h-64 sm:h-72">
        <ProjectPreview project={project} className="rounded-3xl" />
      </div>

      {/* Highlights */}
      <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-8 space-y-5">
        <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
          Key Features &amp; Details
        </h2>
        <ul className="space-y-3 text-sm sm:text-base">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 size-4 text-emerald-600 shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 pt-3 border-t border-[var(--border)]">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-[11px] font-mono bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </section>

      {/* Next Project */}
      <Link
        href={`/projects/${next.slug}`}
        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-10 border-t border-[var(--border)]"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
            Next Project
          </p>
          <p className="editorial-serif text-3xl sm:text-4xl group-hover:text-[var(--accent)] transition-colors">
            {next.title} <span className="italic text-[var(--muted)]">({next.category})</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-5 py-2.5 rounded-full border border-[var(--border-strong)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-foreground)] group-hover:border-[var(--accent)] transition-colors w-fit">
          View <ArrowRight className="size-3.5" />
        </span>
      </Link>
    </main>
  );
}
