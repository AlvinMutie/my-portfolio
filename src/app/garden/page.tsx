import { GARDEN_ENTRIES } from "@/lib/data";

export const metadata = { title: "Digital Garden" };

export default function GardenPage() {
  return (
    <main className="max-w-4xl mx-auto w-full px-5 md:px-10 py-14 md:py-20 space-y-14">
      <header className="space-y-4 max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          Digital Garden
        </p>
        <h1 className="editorial-serif text-5xl sm:text-6xl leading-[0.98]">
          Notes, sketches &amp; tiny experiments.
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
          An informal corner for half-baked ideas, design notes, and lessons picked up while building on the web.
        </p>
      </header>

      <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
        {GARDEN_ENTRIES.map((entry) => (
          <article key={entry.title} className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-3 flex md:flex-col items-center md:items-start justify-between gap-2 font-mono text-xs text-[var(--muted)]">
              <span>{entry.date}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[10px] uppercase tracking-wider">
                {entry.type}
              </span>
            </div>
            <div className="md:col-span-9 space-y-2">
              <h2 className="editorial-serif text-2xl sm:text-3xl leading-[1.12]">
                {entry.title}
              </h2>
              <p className="text-sm text-[var(--muted)] leading-relaxed">{entry.summary}</p>
              <span className="inline-block font-mono text-[10px] uppercase tracking-wider text-[var(--accent)]">
                #{entry.tag}
              </span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
