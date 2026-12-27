import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { REAL_STACK, SITE } from "@/lib/data";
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
            {SITE.name}.
          </h1>
          <div className="pt-2 space-y-1 font-mono text-xs text-[var(--muted)]">
            <p>{SITE.organization}</p>
            <p>{SITE.location}</p>
            <p className="text-[var(--foreground)]"><LiveClock timezone={SITE.timezone} /></p>
          </div>
        </div>

        <div className="md:col-span-7 space-y-5 text-base leading-relaxed text-[var(--muted)]">
          <p className="text-[var(--foreground)] text-lg leading-relaxed">
            {SITE.bio}
          </p>
          <p>
            Through <strong className="text-[var(--foreground)] font-medium">{SITE.organization}</strong>, I build cloud-based operational platforms for Kenyan institutions and businesses — including{" "}
            <a
              href="https://shuleniadvantage.co.ke"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-[var(--accent)]"
            >
              Shuleni Advantage
            </a>{" "}
            and{" "}
            <a
              href="https://kaziniadvantage.co.ke"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 text-[var(--accent)]"
            >
              Kazini Advantage
            </a>
            .
          </p>
          <div className="flex flex-wrap gap-4 pt-2 font-mono text-xs uppercase tracking-wider">
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
            >
              GitHub <ArrowUpRight className="size-3.5" />
            </a>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-[var(--foreground)] hover:text-[var(--accent)]"
            >
              View projects <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Real Stack */}
      <section className="space-y-6">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
          Stack From My Repositories
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REAL_STACK.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 space-y-4"
            >
              <h2 className="font-semibold">{group.title}</h2>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[var(--surface)] border border-[var(--border)] text-[var(--muted)]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Activity Terrain */}
      <section className="space-y-5">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
          GitHub Contribution Terrain
        </p>
        <GithubActivityTerrain />
      </section>
    </main>
  );
}
