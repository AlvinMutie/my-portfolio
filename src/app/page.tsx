"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PluckedText from "@/components/kokonutui/plucked-text";
import GithubActivityTerrain from "@/components/ui/GithubActivityTerrain";
import LiveClock from "@/components/ui/LiveClock";
import { SITE } from "@/lib/data";

export default function HomePage() {
  return (
    <main className="flex-1 w-full">
      {/* ─── WELCOMING HERO ─── */}
      <section className="max-w-5xl mx-auto w-full px-5 sm:px-6 md:px-10 pt-20 sm:pt-28 md:pt-32 pb-16 space-y-10 overflow-x-clip">
        <div className="space-y-5">
          <motion.p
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
            className="space-y-2"
          >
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

        {/* Single Metadata Bar (shown once on the page) */}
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

      {/* ─── A BIT ABOUT ME (no repeated name, clock, or CTAs) ─── */}
      <section className="max-w-5xl mx-auto w-full px-5 sm:px-6 md:px-10 py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-start">
          <p className="md:col-span-4 font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] pt-1">
            A bit about me
          </p>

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
      <section className="max-w-5xl mx-auto w-full px-5 sm:px-6 md:px-10 pt-10 pb-24 space-y-5">
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            Lately
          </p>
          <h2 className="editorial-serif text-3xl sm:text-4xl">
            Contributions over the last 6 months
          </h2>
        </div>
        <GithubActivityTerrain />
      </section>
    </main>
  );
}
