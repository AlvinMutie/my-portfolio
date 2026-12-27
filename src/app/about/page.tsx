import Link from "next/link";
import { ArrowRight, Briefcase, GraduationCap } from "lucide-react";
import { CAPABILITY_CLOUDS, EXPERIENCE, SITE } from "@/lib/data";
import GithubActivityTerrain from "@/components/ui/GithubActivityTerrain";
import LiveClock from "@/components/ui/LiveClock";

export const metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main className="max-w-5xl mx-auto w-full px-5 md:px-10 py-14 md:py-20 space-y-20">
      <section className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-5 space-y-3">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            About Me
          </p>
          <h1 className="editorial-serif text-5xl sm:text-6xl leading-[0.98]">
            Hi, I&apos;m Alvin Mutie.
          </h1>
          <div className="pt-2 space-y-1 font-mono text-xs text-[var(--muted)]">
            <p>{SITE.location}</p>
            <p className="text-[var(--foreground)]"><LiveClock timezone={SITE.timezone} /></p>
          </div>
        </div>

        <div className="md:col-span-7 space-y-5 text-base leading-relaxed text-[var(--muted)]">
          <p>
            I&apos;m a <strong className="text-[var(--foreground)] font-medium">full stack software engineer</strong> who enjoys sitting right between systems engineering and interface craft.
          </p>
          <p>
            I care about <strong className="text-[var(--foreground)] font-medium">calm, fast software</strong> — the kind with predictable APIs, strict TypeScript contracts, thoughtful typography, and motion that helps instead of distracting.
          </p>
          <p>
            Right now I&apos;m focused on building collaborative web tools, AI-assisted workflows, and sleek product sites from Nairobi for teams worldwide.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/now"
              className="inline-flex items-center gap-1.5 text-sm font-mono uppercase tracking-wider text-[var(--accent)] hover:underline"
            >
              What I&apos;m doing now <ArrowRight className="size-3.5" />
            </Link>
            <span className="text-[var(--muted)]">·</span>
            <Link
              href="/uses"
              className="inline-flex items-center gap-1.5 text-sm font-mono uppercase tracking-wider text-[var(--accent)] hover:underline"
            >
              Tools I use <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="space-y-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
          Core Disciplines
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CAPABILITY_CLOUDS.map((cap) => (
            <div
              key={cap.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 space-y-4"
            >
              <h2 className="font-semibold">{cap.title}</h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{cap.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {cap.tags.map((t) => (
                  <span
                    key={t.label}
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono ${
                      t.highlight
                        ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                        : "bg-[var(--surface)] text-[var(--muted)]"
                    }`}
                  >
                    {t.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Story So Far Timeline */}
      <section className="space-y-8">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            Story So Far
          </p>
          <h2 className="editorial-serif text-4xl">Experience &amp; Education</h2>
        </div>

        <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
          {EXPERIENCE.map((item) => {
            const Icon = item.type === "education" ? GraduationCap : Briefcase;
            return (
              <div
                key={`${item.period}-${item.role}`}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4"
              >
                <div className="md:col-span-3 font-mono text-xs text-[var(--muted)]">
                  {item.period}
                </div>
                <div className="md:col-span-9 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 size-8 rounded-lg bg-[var(--surface)] border border-[var(--border)] flex items-center justify-center shrink-0">
                      <Icon className="size-4 text-[var(--accent)]" />
                    </span>
                    <div>
                      <h3 className="font-semibold text-base">{item.role}</h3>
                      <p className="text-xs font-mono text-[var(--muted)]">
                        {item.company} · {item.location}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-[var(--muted)] leading-relaxed">{item.summary}</p>
                  <ul className="space-y-1.5 text-sm">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-2 size-1 rounded-full bg-[var(--accent)] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Activity Terrain */}
      <section className="space-y-5">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
          Contribution Terrain
        </p>
        <GithubActivityTerrain />
      </section>
    </main>
  );
}
