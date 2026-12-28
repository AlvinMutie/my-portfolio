import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import AutoParkLiveEmbed from "@/components/ui/AutoParkLiveEmbed";
import { EXPERIMENTS } from "@/lib/data";

export function generateStaticParams() {
  return EXPERIMENTS.map((exp) => ({ slug: exp.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const exp = EXPERIMENTS.find((e) => e.slug === slug);
  if (!exp) return { title: "Experiment Not Found" };
  return { title: exp.title, description: exp.tagline };
}

export default async function PlaygroundDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const exp = EXPERIMENTS.find((e) => e.slug === slug);
  if (!exp) notFound();

  return (
    <main className="max-w-4xl mx-auto w-full px-5 sm:px-6 md:px-10 py-12 sm:py-16 space-y-14">
      <Link
        href="/playground"
        className="inline-flex items-center gap-2 font-mono text-xs text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
      >
        <ArrowLeft className="size-3.5" />
        Playground
      </Link>

      {/* Editorial header */}
      <header className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
          <span>{exp.category}</span>
          <span>/</span>
          <span>{exp.tags.slice(0, 3).join(", ")}</span>
        </div>

        <h1 className="editorial-serif text-4xl sm:text-5xl md:text-6xl leading-[1.02]">
          {exp.title}
        </h1>

        <p className="text-base sm:text-[17px] text-[var(--muted)] max-w-2xl leading-relaxed">
          {exp.intro}
        </p>

        <div className="flex flex-wrap items-center gap-6 pt-2 text-sm font-mono">
          <a
            href={exp.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--accent)] underline underline-offset-4 decoration-[var(--accent)]/40 hover:decoration-[var(--accent)] transition-colors"
          >
            Open live simulator
            <ArrowUpRight className="size-3.5" />
          </a>
          <a
            href={exp.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--foreground)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--accent)] transition-colors"
          >
            Source code
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
      </header>

      {/* Real live 3D simulation embed */}
      <section className="space-y-2.5">
        <AutoParkLiveEmbed url={exp.liveUrl} title={exp.title} />
        <p className="font-mono text-[11px] text-[var(--muted)]">
          Runs locally in the browser with no backend. Click Interact inside the frame to orbit or trigger parking.
        </p>
      </section>

      {/* Clean typographic breakdown (no card clutter) */}
      <section className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
        <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          <h2 className="md:col-span-4 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)] pt-1">
            Implementation
          </h2>
          <div className="md:col-span-8 space-y-6">
            {exp.highlights.map((item) => (
              <div key={item.title} className="space-y-1">
                <h3 className="text-sm sm:text-base font-semibold text-[var(--foreground)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          <h2 className="md:col-span-4 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)] pt-1">
            Controls
          </h2>
          <div className="md:col-span-8 divide-y divide-[var(--border)]">
            {exp.controls.map((c) => (
              <div
                key={c.key}
                className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4 text-sm"
              >
                <span className="font-mono text-xs text-[var(--foreground)] shrink-0">
                  {c.key}
                </span>
                <span className="text-[var(--muted)] text-right">{c.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          <h2 className="md:col-span-4 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)] pt-1">
            Modules
          </h2>
          <div className="md:col-span-8 space-y-4">
            {exp.modules.map((m) => (
              <div key={m.path} className="space-y-0.5">
                <code className="font-mono text-xs text-[var(--foreground)]">
                  {m.path}
                </code>
                <p className="text-sm text-[var(--muted)]">{m.role}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
          <h2 className="md:col-span-4 font-mono text-[11px] uppercase tracking-widest text-[var(--muted)] pt-1">
            Stack
          </h2>
          <p className="md:col-span-8 text-sm font-mono text-[var(--foreground)] leading-relaxed">
            {exp.tags.join("  /  ")}
          </p>
        </div>
      </section>
    </main>
  );
}
