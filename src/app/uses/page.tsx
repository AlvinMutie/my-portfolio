import { REAL_STACK } from "@/lib/data";

export const metadata = { title: "Stack" };

export default function UsesPage() {
  return (
    <main className="max-w-4xl mx-auto w-full px-5 md:px-10 py-14 md:py-20 space-y-14">
      <header className="space-y-4 max-w-2xl">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          Stack
        </p>
        <h1 className="editorial-serif text-5xl sm:text-6xl leading-[0.98]">
          Languages, frameworks &amp; tools.
        </h1>
        <p className="text-sm sm:text-base text-[var(--muted)]">
          Derived directly from my public repositories on GitHub.
        </p>
      </header>

      <div className="space-y-12">
        {REAL_STACK.map((group) => (
          <section key={group.title} className="space-y-4">
            <h2 className="font-mono text-xs uppercase tracking-widest text-[var(--muted)]">
              {group.title}
            </h2>
            <div className="border-t border-[var(--border)] py-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="px-3.5 py-2 rounded-full text-xs font-mono border border-[var(--border)] bg-[var(--surface-elevated)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
