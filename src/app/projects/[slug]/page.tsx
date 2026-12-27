import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "@/lib/data";
import ProjectPreview from "@/components/ui/ProjectPreview";

export function generateStaticParams() {
  return PROJECTS.filter((p) => !p.locked).map((p) => ({ slug: p.slug }));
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
  const unlocked = PROJECTS.filter((p) => !p.locked);
  const idx = unlocked.findIndex((p) => p.slug === slug);
  if (idx === -1) notFound();

  const project = unlocked[idx];
  const next = unlocked[(idx + 1) % unlocked.length];

  return (
    <main className="max-w-4xl mx-auto w-full px-5 md:px-10 py-14 md:py-20 space-y-14">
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
          <span className="text-[var(--muted)]">{project.year}</span>
          <span className="px-2.5 py-0.5 rounded-full border border-[var(--border)] bg-[var(--surface)]">
            {project.status}
          </span>
        </div>

        <h1 className="editorial-serif text-5xl sm:text-6xl leading-[0.98]">
          {project.outcome}
        </h1>
        <p className="text-base text-[var(--muted)] leading-relaxed max-w-2xl">
          <strong className="text-[var(--foreground)] font-semibold">{project.title}</strong> — {project.description}
        </p>

        <div className="flex flex-wrap gap-3 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[var(--espresso)] dark:bg-[#F5F2EB] text-[#FDFCF8] dark:text-[#11100F] hover:bg-[var(--accent)] transition-colors"
            >
              Live preview <ArrowUpRight className="size-4" />
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border border-[var(--border-strong)] hover:border-[var(--accent)] transition-colors"
          >
            <Github className="size-4" /> Source code
          </a>
        </div>
      </header>

      <div className="h-72 sm:h-80">
        <ProjectPreview project={project} className="rounded-3xl" />
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 border-y border-[var(--border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
        <div className="py-5 sm:px-5 first:sm:pl-0">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">Role</p>
          <p className="text-sm font-semibold mt-1">{project.role}</p>
        </div>
        <div className="py-5 sm:px-5">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">Timeline</p>
          <p className="text-sm font-semibold mt-1">{project.timeline}</p>
        </div>
        {project.metrics.slice(0, 2).map((m) => (
          <div key={m.label} className="py-5 sm:px-5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">{m.label}</p>
            <p className="editorial-serif text-3xl text-[var(--accent)] mt-0.5">{m.value}</p>
          </div>
        ))}
      </div>

      {/* Challenge & Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">01 / Challenge</p>
          <p className="text-sm sm:text-base leading-relaxed">{project.challenge}</p>
        </div>
        <div className="space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">02 / Approach</p>
          <p className="text-sm sm:text-base leading-relaxed">{project.solution}</p>
        </div>
      </div>

      {/* Architecture & Outcomes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">Architecture</h2>
          <ul className="space-y-2.5 text-sm">
            {project.architecture.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 size-1.5 rounded-full bg-[var(--accent)] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 space-y-4">
          <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">Highlights</h2>
          <ul className="space-y-2.5 text-sm">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 size-4 text-emerald-600 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {project.codeSnippet && (
        <div className="rounded-2xl overflow-hidden border border-[var(--border)] bg-[#1C1917] text-[#F5F2EB]">
          <div className="px-4 py-2.5 border-b border-white/10 font-mono text-[11px] text-white/60">
            {project.codeSnippet.filename}
          </div>
          <pre className="p-5 overflow-x-auto text-xs sm:text-sm font-mono leading-relaxed">
            <code>{project.codeSnippet.code}</code>
          </pre>
        </div>
      )}

      {/* Next Project */}
      <Link
        href={`/projects/${next.slug}`}
        className="group flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-10 border-t border-[var(--border)]"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
            Next Case Study
          </p>
          <p className="editorial-serif text-3xl sm:text-4xl group-hover:text-[var(--accent)] transition-colors">
            {next.title} — <span className="italic">{next.category}</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider px-5 py-2.5 rounded-full border border-[var(--border-strong)] group-hover:bg-[var(--accent)] group-hover:text-[var(--accent-foreground)] group-hover:border-[var(--accent)] transition-colors w-fit">
          Read next <ArrowRight className="size-3.5" />
        </span>
      </Link>
    </main>
  );
}
