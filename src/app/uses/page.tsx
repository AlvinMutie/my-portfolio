import { USES_GROUPS } from "@/lib/data";

export const metadata = { title: "Uses" };

export default function UsesPage() {
  return (
    <main className="max-w-4xl mx-auto w-full px-5 md:px-10 py-14 md:py-20 space-y-14">
      <header className="space-y-4 max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          /uses
        </p>
        <h1 className="editorial-serif text-5xl sm:text-6xl leading-[0.98]">
          Tools, stack &amp; daily setup.
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)]">
          The software, languages, and infrastructure I reach for most often.
        </p>
      </header>

      <div className="space-y-12">
        {USES_GROUPS.map((group) => (
          <section key={group.title} className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
              {group.title}
            </h2>
            <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                >
                  <span className="font-semibold text-sm">{item.name}</span>
                  <span className="text-sm text-[var(--muted)]">{item.note}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
