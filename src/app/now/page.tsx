import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NOW_ITEMS, SITE } from "@/lib/data";

export const metadata = { title: "Now" };

export default function NowPage() {
  return (
    <main className="max-w-3xl mx-auto w-full px-5 md:px-10 py-14 md:py-20 space-y-12">
      <header className="space-y-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
          /now · Updated Dec 2026
        </p>
        <h1 className="editorial-serif text-5xl sm:text-6xl leading-[0.98]">
          What I&apos;m focused on right now.
        </h1>
        <p className="text-sm text-[var(--muted)]">
          Inspired by the indie web <span className="font-mono">/now</span> movement — a snapshot of what has my attention in {SITE.location}.
        </p>
      </header>

      <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
        {NOW_ITEMS.map((item) => (
          <div key={item.label} className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2">
            <p className="sm:col-span-3 font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
              {item.label}
            </p>
            <p className="sm:col-span-9 text-sm sm:text-base leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>

      <div className="pt-4">
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent)] hover:underline"
        >
          Reach out if our interests overlap <ArrowRight className="size-3.5" />
        </Link>
      </div>
    </main>
  );
}
