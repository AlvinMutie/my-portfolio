import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { AutoParkLotIllustration } from "@/components/ui/AutoParkIllustrations";
import { EXPERIMENTS } from "@/lib/data";

export const metadata = {
  title: "Playground",
  description: "Side experiments, simulations, and things built out of curiosity.",
};

export default function PlaygroundPage() {
  return (
    <main className="max-w-5xl mx-auto w-full px-4 sm:px-6 md:px-10 py-12 sm:py-16 md:py-20 space-y-16">
      {/* Header */}
      <header className="space-y-4 max-w-2xl">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          <Sparkles className="size-3.5" />
          Playground [0{EXPERIMENTS.length}]
        </p>
        <h1 className="editorial-serif text-[clamp(2.8rem,6.5vw,4.8rem)] leading-[0.96]">
          Things I&apos;ve been experimenting with on the side.
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
          Smaller builds, interactive simulations, and curiosity-driven prototypes. Click any experiment to read how it works before launching it.
        </p>
      </header>

      {/* Belle Duffner style large rounded showcase cards */}
      <section className="space-y-16">
        {EXPERIMENTS.map((exp) => (
          <article key={exp.slug} className="group space-y-6">
            <Link
              href={`/playground/${exp.slug}`}
              className="block rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <AutoParkLotIllustration />
            </Link>

            {/* Centered editorial serif caption matching Belle Duffner */}
            <div className="text-center max-w-2xl mx-auto space-y-2.5 px-2">
              <Link
                href={`/playground/${exp.slug}`}
                className="inline-block editorial-serif text-3xl sm:text-4xl leading-[1.08] text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors"
              >
                {exp.outcome}
              </Link>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--muted)]">
                {exp.title} · {exp.category} · {exp.status}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-mono uppercase tracking-wider">
                <Link
                  href={`/playground/${exp.slug}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors"
                >
                  Read overview
                  <ArrowUpRight className="size-3.5" />
                </Link>
                <a
                  href={exp.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  Open live demo
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
