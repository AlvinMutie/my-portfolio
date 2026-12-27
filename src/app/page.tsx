"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import LiveClock from "@/components/ui/LiveClock";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import ProjectPreview from "@/components/ui/ProjectPreview";
import GithubActivityTerrain from "@/components/ui/GithubActivityTerrain";
import { CAPABILITY_CLOUDS, PROJECTS, SITE, TECH_MARQUEE } from "@/lib/data";
import { playTick } from "@/lib/sound";

export default function HomePage() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <main className="flex-1 w-full">
      {/* ─── HERO (Linda Jolly staggered serif × Belle warmth × Joshua peeking strip) ─── */}
      <section className="max-w-6xl mx-auto px-5 md:px-10 pt-14 md:pt-20 pb-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-8 space-y-3"
          >
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>{SITE.availability}</span>
            </p>
            <h1 className="editorial-serif text-[3.6rem] sm:text-[5rem] md:text-[6.2rem] leading-[0.94] tracking-[-0.03em]">
              Alvin Mutie{" "}
              <span className="italic text-[var(--muted)]">builds</span>
              <br />
              calm, fast software.
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 space-y-5 pb-2"
          >
            <p className="text-sm sm:text-[15px] text-[var(--muted)] leading-relaxed">
              Full stack software engineer in{" "}
              <span className="text-[var(--foreground)] font-medium">{SITE.location}</span>. I design and ship web apps, real-time systems, and tactile UI with{" "}
              <span className="text-[var(--foreground)] font-medium">TypeScript, Next.js &amp; Go</span>.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/projects"
                onClick={() => playTick("click")}
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[var(--espresso)] dark:bg-[#F5F2EB] text-[#FDFCF8] dark:text-[#11100F] hover:bg-[var(--accent)] dark:hover:bg-[var(--accent)] dark:hover:text-[#0B1220] transition-colors"
              >
                <span>View work</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                onClick={() => playTick("click")}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                Let&apos;s chat
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Inline Directory Metadata Bar (Steven Hanley inspired) */}
        <div className="border-y border-[var(--border)] py-3.5 flex flex-wrap items-center justify-between gap-4 text-[11px] font-mono uppercase tracking-wider text-[var(--muted)]">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span>{SITE.role}</span>
            <span className="hidden sm:inline opacity-40">/</span>
            <span>{SITE.location}</span>
            <span className="hidden sm:inline opacity-40">/</span>
            <span className="text-[var(--foreground)]">
              <LiveClock timezone={SITE.timezone} />
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-[var(--foreground)] normal-case font-medium">{SITE.email}</span>
            <CopyEmailButton email={SITE.email} label="Copy" />
          </div>
        </div>

        {/* Fanned / Tilted Peeking Preview Strip (Joshua Baker inspired) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {featured.map((project, i) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              onClick={() => playTick("soft")}
              className={`group block transition-transform duration-500 hover:-translate-y-1.5 ${
                i === 0 ? "sm:-rotate-1" : i === 2 ? "sm:rotate-1" : "sm:translate-y-1"
              } hover:rotate-0`}
            >
              <div className="h-44">
                <ProjectPreview project={project} />
              </div>
              <div className="flex items-center justify-between pt-2 px-1 text-[11px] font-mono">
                <span className="text-[var(--foreground)] font-medium">{project.title}</span>
                <span className="text-[var(--muted)]">{project.year}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── TECH MARQUEE ─── */}
      <div className="border-y border-[var(--border)] bg-[var(--surface)]/70 py-3.5 overflow-hidden">
        <div className="flex w-max animate-marquee gap-9 pr-9">
          {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)] inline-flex items-center gap-3 whitespace-nowrap"
            >
              <span className="size-1 rounded-full bg-[var(--accent)]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ─── FEATURED CASE STUDIES (Belle Duffner outcome cards) ─── */}
      <section className="max-w-6xl mx-auto px-5 md:px-10 py-20 md:py-24 space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
              Selected Work [0{featured.length}]
            </p>
            <h2 className="editorial-serif text-4xl sm:text-5xl">
              Featured case studies
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            All {PROJECTS.length} projects <ArrowRight className="size-3.5" />
          </Link>
        </div>

        <div className="space-y-6">
          {featured.map((project, idx) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              onClick={() => playTick("soft")}
              className="group block rounded-3xl border border-[var(--border)] bg-[var(--surface-elevated)] p-4 sm:p-6 hover:border-[var(--border-strong)] transition-all"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className={`md:col-span-6 h-56 sm:h-64 ${idx % 2 === 1 ? "md:order-2" : ""}`}>
                  <ProjectPreview project={project} />
                </div>

                <div className={`md:col-span-6 space-y-4 px-1 sm:px-3 ${idx % 2 === 1 ? "md:order-1" : ""}`}>
                  <div className="flex items-center gap-2.5 text-[11px] font-mono">
                    <span className="text-[var(--accent)] font-semibold">{project.number}</span>
                    <span className="text-[var(--muted)]">{project.category}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-[10px] uppercase tracking-wider">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="editorial-serif text-3xl sm:text-4xl leading-[1.08] group-hover:text-[var(--accent)] transition-colors">
                    {project.outcome}
                  </h3>

                  <p className="text-sm text-[var(--muted)] leading-relaxed">
                    <strong className="text-[var(--foreground)] font-medium">{project.title}</strong> — {project.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-[var(--surface)] text-[var(--muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
                      Read case study <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ─── LIVE GITHUB ACTIVITY TERRAIN (KokonutUI) ─── */}
      <section className="max-w-6xl mx-auto px-5 md:px-10 py-14 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
              Open Source Rhythm
            </p>
            <h2 className="editorial-serif text-4xl sm:text-5xl">
              Shipping steadily on GitHub
            </h2>
          </div>
          <a
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
          >
            @{SITE.githubUsername} <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <GithubActivityTerrain />
      </section>

      {/* ─── CAPABILITY TAG CLOUDS (Manish Kr. inspired) ─── */}
      <section className="max-w-6xl mx-auto px-5 md:px-10 py-20 space-y-10">
        <div className="space-y-1.5">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)]">
            Capabilities
          </p>
          <h2 className="editorial-serif text-4xl sm:text-5xl">
            How I help teams ship
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CAPABILITY_CLOUDS.map((cap, idx) => (
            <div
              key={cap.title}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-2.5">
                <span className="font-mono text-[11px] text-[var(--muted)]">0{idx + 1}</span>
                <h3 className="text-lg font-semibold tracking-tight">{cap.title}</h3>
                <p className="text-sm text-[var(--muted)] leading-relaxed">{cap.description}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cap.tags.map((t) => (
                  <span
                    key={t.label}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-mono ${
                      t.highlight
                        ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                        : "bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)]"
                    }`}
                  >
                    {t.label}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── COMPACT ARCHIVE INDEX (Steven Hanley inspired) ─── */}
      <section className="max-w-6xl mx-auto px-5 md:px-10 pb-24 space-y-6">
        <div className="flex items-end justify-between">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
            Full Project Index [0{PROJECTS.length}]
          </p>
          <Link href="/projects" className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] hover:underline">
            Explore all →
          </Link>
        </div>

        <div className="border-t border-[var(--border)] divide-y divide-[var(--border)]">
          {PROJECTS.map((project) =>
            project.locked ? (
              <div
                key={project.slug}
                className="flex items-center justify-between gap-4 py-4 px-2 text-xs font-mono uppercase tracking-wider text-[var(--muted)]/70"
              >
                <span className="flex items-center gap-3">
                  <Lock className="size-3.5" />
                  <span>{project.title}</span>
                </span>
                <span>{project.status}</span>
              </div>
            ) : (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                onMouseEnter={() => playTick("soft")}
                onClick={() => playTick("click")}
                className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-4 px-2 hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] transition-colors duration-150"
              >
                <span className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider font-semibold">
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span className="group-hover:underline underline-offset-4">{project.title}</span>
                </span>
                <span className="flex items-center gap-5 font-mono text-[11px] uppercase tracking-wider opacity-75">
                  <span className="hidden sm:inline">{project.category}</span>
                  <span>{project.year}</span>
                </span>
              </Link>
            )
          )}
        </div>
      </section>
    </main>
  );
}
