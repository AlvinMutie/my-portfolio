"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PluckedText from "@/components/kokonutui/plucked-text";
import ScrollIndex from "@/components/kokonutui/scroll-index";
import GithubActivityTerrain from "@/components/ui/GithubActivityTerrain";
import LiveClock from "@/components/ui/LiveClock";
import { SITE } from "@/lib/data";

export default function HomePage() {
  return (
    <main className="flex-1 w-full relative">
      {/* Subtle vertical dotted editorial rail along the left margin (desktop only) */}
      <aside
        aria-hidden="true"
        className="hidden xl:flex flex-col items-center fixed left-7 top-1/2 -translate-y-1/2 z-20 gap-3 pointer-events-none select-none"
      >
        <span className="h-14 border-l border-dashed border-[var(--border-strong)]" />
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--muted)] [writing-mode:vertical-rl] rotate-180">
          01 Intro
        </span>
        <span className="h-8 border-l border-dashed border-[var(--border-strong)]" />
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--muted)] [writing-mode:vertical-rl] rotate-180">
          02 About
        </span>
        <span className="h-8 border-l border-dashed border-[var(--border-strong)]" />
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--muted)] [writing-mode:vertical-rl] rotate-180">
          03 Lately
        </span>
        <span className="h-14 border-l border-dashed border-[var(--border-strong)]" />
      </aside>

      {/* Kokonut UI ScrollIndex wrapping the Home page content */}
      <ScrollIndex
        scroller="window"
        selector="[data-index-heading]"
        className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10"
      >
        {/* ─── WELCOMING HERO ─── */}
        <section className="relative w-full pt-20 sm:pt-28 md:pt-32 pb-16 space-y-10 overflow-x-clip">
          <div className="relative space-y-5">
            {/* Hand-drawn dotted arrow pointing at "Welcome, glad you're here." */}
            <div
              aria-hidden="true"
              className="hidden lg:flex flex-col items-end absolute -left-24 -top-5 pointer-events-none select-none text-[var(--accent)]/80"
            >
              <span className="font-mono text-[10px] italic -rotate-6 mb-0.5 text-[var(--muted)]">
                start here
              </span>
              <svg
                width="82"
                height="40"
                viewBox="0 0 82 40"
                fill="none"
                className="overflow-visible"
              >
                <path
                  d="M6 6 C 22 24, 48 30, 74 26"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeDasharray="3.5 3.5"
                  strokeLinecap="round"
                />
                <path
                  d="M67 21 L 75 26 L 68 32"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <motion.p
              data-index-heading=""
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono text-xs tracking-wide text-[var(--accent)]"
            >
              Welcome, glad you&apos;re here.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="relative space-y-2"
            >
              {/* Small dotted arrow nudging visitors to pluck the name */}
              <div
                aria-hidden="true"
                className="hidden lg:flex items-center gap-1 absolute -left-28 top-1/3 -translate-y-1/2 pointer-events-none select-none text-[var(--muted)]/85"
              >
                <span className="font-mono text-[10px] italic -rotate-3">
                  pluck me
                </span>
                <svg width="46" height="20" viewBox="0 0 46 20" fill="none">
                  <path
                    d="M2 12 C 16 18, 30 14, 42 8"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M36 6 L 43 7.5 L 39 13.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <PluckedText
                text={SITE.name}
                tension={1.1}
                strum={true}
                className="w-full justify-start editorial-serif text-[clamp(2.8rem,9vw,6.4rem)] leading-none text-[var(--foreground)]"
              />
              <p className="editorial-serif italic text-[clamp(1.5rem,4vw,2.9rem)] leading-[1.12] text-[var(--muted)]">
                I build software that makes everyday work a little easier.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 pt-3"
            >
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition-colors"
              >
                <span>See my work</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                Say hello
              </Link>
            </motion.div>
          </div>

          {/* Single Metadata Bar */}
          <div className="border-y border-[var(--border)] py-3.5 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <span>{SITE.role}</span>
              <span className="hidden sm:inline opacity-40">/</span>
              <span>{SITE.location}</span>
            </div>
            <span className="text-[var(--foreground)]">
              <LiveClock timezone={SITE.timezone} />
            </span>
          </div>
        </section>

        {/* ─── A BIT ABOUT ME ─── */}
        <section className="w-full py-10 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
            <h2
              data-index-heading=""
              className="md:col-span-4 font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] pt-1"
            >
              A bit about me
            </h2>

            <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] leading-[1.7] text-[var(--muted)]">
              <p className="text-[var(--foreground)]">
                I&apos;m curious by nature and love figuring out how things fit together. Most of my time goes into turning rough ideas into practical tools people can actually use.
              </p>
              <p>
                Lately that&apos;s included live platforms like{" "}
                <a
                  href="https://shuleniadvantage.co.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[var(--accent)]/40 underline-offset-4 text-[var(--accent)] hover:decoration-[var(--accent)] transition-colors"
                >
                  Shuleni Advantage
                </a>{" "}
                and{" "}
                <a
                  href="https://kaziniadvantage.co.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-[var(--accent)]/40 underline-offset-4 text-[var(--accent)] hover:decoration-[var(--accent)] transition-colors"
                >
                  Kazini Advantage
                </a>
                , along with a few open-source projects over on{" "}
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-0.5 underline decoration-[var(--foreground)]/30 underline-offset-4 text-[var(--foreground)] hover:text-[var(--accent)] hover:decoration-[var(--accent)] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="size-3.5" />
                </a>
                .
              </p>
            </div>
          </div>
        </section>

        {/* ─── GITHUB ACTIVITY TERRAIN ─── */}
        <section className="w-full pt-10 pb-24 space-y-5">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
              Lately
            </p>
            <h2
              data-index-heading=""
              className="editorial-serif text-3xl sm:text-4xl"
            >
              Contributions over the last 6 months
            </h2>
          </div>
          <GithubActivityTerrain />
        </section>
      </ScrollIndex>
    </main>
  );
}
