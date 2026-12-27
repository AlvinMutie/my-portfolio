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
      {/* ─── HERO ─── */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 md:px-10 pt-16 sm:pt-24 md:pt-28 pb-14 space-y-10 overflow-x-clip">
        <div className="space-y-6">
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
            <p className="editorial-serif italic text-[clamp(1.55rem,4.2vw,3.1rem)] leading-[1.1] text-[var(--muted)]">
              I like building software that actually helps.
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-[var(--muted)] max-w-xl leading-relaxed"
          >
            I&apos;m a developer who enjoys figuring out how things work and turning rough ideas into tools people can use every day. Feel free to look around.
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
              <span>See what I&apos;ve built</span>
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

        {/* Minimal Inline Metadata Bar */}
        <div className="border-y border-[var(--border)] py-3.5 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
          <span>{SITE.role}</span>
          <span className="text-[var(--foreground)]">
            <LiveClock timezone={SITE.timezone} />
          </span>
        </div>
      </section>

      {/* ─── ABOUT (moved from /about) ─── */}
      <section className="max-w-6xl mx-auto w-full px-4 sm:px-6 md:px-10 py-14 md:py-20 space-y-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 space-y-3">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
              About Me
            </p>
            <h2 className="editorial-serif text-4xl sm:text-5xl leading-[1.02]">
              {SITE.name}.
            </h2>
            <div className="pt-2 space-y-1 font-mono text-xs text-[var(--muted)]">
              <p>{SITE.location}</p>
              <p className="text-[var(--foreground)]">
                <LiveClock timezone={SITE.timezone} />
              </p>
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
        </div>

        {/* Live Activity Terrain (auto morphs Flat <-> 3D Terrain on scroll) */}
        <div className="space-y-5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
            Contributions over the last 6 months
          </p>
          <GithubActivityTerrain />
        </div>
      </section>
    </main>
  );
}
