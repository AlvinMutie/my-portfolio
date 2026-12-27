"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PluckedText from "@/components/kokonutui/plucked-text";
import LiveClock from "@/components/ui/LiveClock";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import { SITE } from "@/lib/data";

export default function HomePage() {
  return (
    <main className="flex-1 w-full flex flex-col justify-center">
      {/* ─── HERO ONLY ─── */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 md:px-10 py-16 sm:py-24 md:py-28 space-y-12 overflow-x-clip">
        <div className="space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]"
          >
            {SITE.location}
          </motion.p>

          {/* Interactive KokonutUI PluckedText on Alvin Mutie */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-2"
          >
            <PluckedText
              text={SITE.name}
              tension={1.1}
              strum={true}
              className="w-full justify-start editorial-serif text-[clamp(2.8rem,9vw,6.8rem)] leading-none text-[var(--foreground)]"
            />
            <p className="editorial-serif italic text-[clamp(1.6rem,4.4vw,3.4rem)] leading-[1.08] text-[var(--muted)]">
              builds problem-solving tools.
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-[var(--muted)] max-w-xl leading-relaxed"
          >
            {SITE.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors"
            >
              <span>View work</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              Contact
            </Link>
          </motion.div>
        </div>

        {/* Minimal Inline Metadata Bar */}
        <div className="border-y border-[var(--border)] py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span>{SITE.role}</span>
            <span className="hidden sm:inline opacity-40">/</span>
            <span className="text-[var(--foreground)]">
              <LiveClock timezone={SITE.timezone} />
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${SITE.email}`}
              className="text-[var(--foreground)] normal-case font-medium hover:text-[var(--accent)] transition-colors break-all"
            >
              {SITE.email}
            </a>
            <CopyEmailButton email={SITE.email} label="Copy" />
          </div>
        </div>
      </section>
    </main>
  );
}
