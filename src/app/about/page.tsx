import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/data";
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
            <p>{SITE.location}</p>
            <p className="text-[var(--foreground)]"><LiveClock timezone={SITE.timezone} /></p>
          </div>
        </div>

        <div className="md:col-span-7 space-y-5 text-base leading-relaxed text-[var(--muted)]">
          <p className="text-[var(--foreground)] text-lg leading-relaxed">
            {SITE.bio}
          </p>
          <p>
            I build cloud-based operational platforms and open-source developer tools, including{" "}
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
              View work &amp; stack <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Live Activity Terrain */}
      <section className="space-y-5">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
          Contributions over the last 6 months
        </p>
        <GithubActivityTerrain />
      </section>
    </main>
  );
}
