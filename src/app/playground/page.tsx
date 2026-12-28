import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AutoParkLiveEmbed from "@/components/ui/AutoParkLiveEmbed";
import { EXPERIMENTS } from "@/lib/data";

export const metadata = {
  title: "Playground",
  description: "Side experiments and prototypes.",
};

export default function PlaygroundPage() {
  return (
    <main className="max-w-5xl mx-auto w-full px-5 sm:px-6 md:px-10 py-14 sm:py-20 space-y-12">
      <header className="space-y-3 border-b border-[var(--border)] pb-8">
        <h1 className="editorial-serif text-4xl sm:text-5xl md:text-6xl leading-[1.02]">
          Playground
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] max-w-xl">
          Side experiments and prototypes built to test ideas outside client work.
        </p>
      </header>

      <section className="space-y-14">
        {EXPERIMENTS.map((exp) => (
          <article key={exp.slug} className="group space-y-4">
            <Link
              href={`/playground/${exp.slug}`}
              aria-label={`Read overview of ${exp.title}`}
              className="block rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] transition-opacity hover:opacity-95"
            >
              <AutoParkLiveEmbed
                url={exp.liveUrl}
                title={exp.title}
                previewOnly={true}
              />
            </Link>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 pt-1">
              <div className="space-y-1">
                <Link
                  href={`/playground/${exp.slug}`}
                  className="inline-flex items-center gap-1.5 text-base font-semibold tracking-tight text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors"
                >
                  <span>{exp.title}</span>
                  <ArrowUpRight className="size-4 opacity-45 group-hover:opacity-100 transition-opacity" />
                </Link>
                <p className="text-sm text-[var(--muted)]">
                  {exp.tagline}
                </p>
              </div>

              <div className="flex items-center gap-5 shrink-0 font-mono text-xs text-[var(--muted)]">
                <Link
                  href={`/playground/${exp.slug}`}
                  className="hover:text-[var(--foreground)] transition-colors underline underline-offset-4 decoration-[var(--border-strong)]"
                >
                  Overview
                </Link>
                <a
                  href={exp.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline underline-offset-4"
                >
                  Live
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
