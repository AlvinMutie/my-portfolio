import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, Globe } from "lucide-react";
import {
  AutoParkLotIllustration,
  AutoParkPipelineIllustration,
  AutoParkPlannerIllustration,
  AutoParkTelemetryCard,
} from "@/components/ui/AutoParkIllustrations";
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
    <main className="max-w-4xl mx-auto w-full px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-20 space-y-16">
      {/* Back link */}
      <div>
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowLeft className="size-3.5" /> Back to Playground
        </Link>
      </div>

      {/* Belle Duffner style centered editorial header */}
      <header className="text-center max-w-2xl mx-auto space-y-5">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          {exp.number} · {exp.category} · {exp.status}
        </p>
        <h1 className="editorial-serif text-[clamp(2.6rem,6vw,4.5rem)] leading-[0.98]">
          {exp.outcome}
        </h1>
        <p className="text-base sm:text-[17px] text-[var(--muted)] leading-relaxed">
          {exp.intro}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={exp.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors"
          >
            <Globe className="size-4" />
            Launch simulator
            <ArrowUpRight className="size-4" />
          </a>
          <a
            href={exp.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-medium border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <Github className="size-4" />
            View source
          </a>
        </div>
      </header>

      {/* Main Schematic Illustration */}
      <section className="space-y-3">
        <AutoParkLotIllustration />
        <p className="text-center font-mono text-[11px] text-[var(--muted)]">
          Top-down schematic of the 12-bay lot, EV bays, crosswalk, LiDAR sweep, and reverse-park trajectory.
        </p>
      </section>

      {/* How It Works Pipeline */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            How it works
          </p>
          <h2 className="editorial-serif text-3xl sm:text-4xl">
            From scanning bays to steering smoothly
          </h2>
        </div>
        <AutoParkPipelineIllustration />
      </section>

      {/* Visual Breakdown: Planner Debug Overlay */}
      <section className="space-y-6">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            Motion Planning
          </p>
          <h2 className="editorial-serif text-3xl sm:text-4xl">
            Checking every candidate path for collisions
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            Pressing <kbd className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--surface)] border border-[var(--border)]">D</kbd> shows the planner thinking out loud. Candidate curves that brush a parked car or cone get rejected with Separating Axis Theorem (SAT) bounding-box checks, while the winning arc renders its swept chassis footprints.
          </p>
        </div>
        <AutoParkPlannerIllustration />
      </section>

      {/* Visual Breakdown: Telemetry HUD */}
      <section className="space-y-6">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            Telemetry &amp; Feel
          </p>
          <h2 className="editorial-serif text-3xl sm:text-4xl">
            Real-time clearance, steering trace &amp; lighting
          </h2>
          <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
            Runs 100% locally in the browser with no backend or external textures. Built with Three.js TSL node materials on WebGPU (with automatic WebGL2 fallback), Day and Dusk lighting, and a pedestrian yielding trigger.
          </p>
        </div>
        <AutoParkTelemetryCard />
      </section>

      {/* Feature List */}
      <section className="space-y-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          What&apos;s inside
        </p>
        <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
          {exp.highlights.map((item) => (
            <div
              key={item.title}
              className="py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6"
            >
              <h3 className="md:col-span-4 font-semibold text-sm sm:text-base text-[var(--foreground)]">
                {item.title}
              </h3>
              <p className="md:col-span-8 text-sm text-[var(--muted)] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Controls & Shortcuts */}
      <section className="space-y-5">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          Controls &amp; shortcuts
        </p>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] overflow-hidden divide-y divide-[var(--border)]">
          {exp.controls.map((c) => (
            <div
              key={c.key}
              className="px-5 py-3 flex items-center justify-between gap-4 text-sm"
            >
              <kbd className="font-mono text-xs px-2.5 py-1 rounded-lg bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground)] shrink-0">
                {c.key}
              </kbd>
              <span className="text-[var(--muted)] text-right">{c.action}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Core Modules & Stack */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
            Key modules
          </p>
          <ul className="space-y-3 text-sm">
            {exp.modules.map((m) => (
              <li key={m.path} className="space-y-0.5">
                <code className="font-mono text-xs text-[var(--accent)]">{m.path}</code>
                <p className="text-[var(--muted)] text-xs leading-relaxed">{m.role}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
              Tech stack
            </p>
            <div className="flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-[var(--surface)] border border-[var(--border)] text-[var(--foreground)]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <a
            href={exp.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors"
          >
            Try AutoPark live <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>

      {/* Optional inline simulator embed */}
      <section className="space-y-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          Try it right here
        </p>
        <AutoParkLiveEmbed url={exp.liveUrl} title={exp.title} />
      </section>

      {/* Footer Back link */}
      <div className="pt-8 border-t border-[var(--border)] flex items-center justify-between gap-4">
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
        >
          <ArrowLeft className="size-3.5" /> Back to Playground
        </Link>
        <a
          href={exp.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--accent)] hover:underline underline-offset-4"
        >
          Source on GitHub <ArrowUpRight className="size-3.5" />
        </a>
      </div>
    </main>
  );
}
