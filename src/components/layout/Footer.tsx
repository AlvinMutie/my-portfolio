"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import LiveClock from "@/components/ui/LiveClock";
import { SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative bg-[#2A1E17] dark:bg-[#0D0B0A] text-[#F5F2EB] overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1D4ED8]/25 via-transparent to-transparent"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-10 pt-16 pb-12 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-12">
          <div className="space-y-3 max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#93C5FD]">
              {SITE.organization} · {SITE.location}
            </p>
            <h2 className="editorial-serif text-4xl sm:text-5xl md:text-6xl leading-[1.02]">
              Let&apos;s build something useful together.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${SITE.email}`}
              className="text-sm font-mono underline underline-offset-4 hover:text-[#93C5FD] transition-colors"
            >
              {SITE.email}
            </a>
            <CopyEmailButton
              email={SITE.email}
              className="border-white/25 text-[#F5F2EB] hover:border-[#93C5FD] hover:text-[#93C5FD]"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
              Navigate
            </p>
            <ul className="space-y-2 text-white/85">
              <li><Link href="/" className="hover:text-[#93C5FD] transition-colors">Home</Link></li>
              <li><Link href="/projects" className="hover:text-[#93C5FD] transition-colors">Work</Link></li>
              <li><Link href="/about" className="hover:text-[#93C5FD] transition-colors">About</Link></li>
              <li><Link href="/uses" className="hover:text-[#93C5FD] transition-colors">Stack</Link></li>
              <li><Link href="/contact" className="hover:text-[#93C5FD] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
              Products
            </p>
            <ul className="space-y-2 text-white/85">
              <li>
                <a href="https://shuleniadvantage.co.ke" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#93C5FD] transition-colors">
                  Shuleni Advantage <ArrowUpRight className="size-3 opacity-60" />
                </a>
              </li>
              <li>
                <a href="https://kaziniadvantage.co.ke" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#93C5FD] transition-colors">
                  Kazini Advantage <ArrowUpRight className="size-3 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
              Connect
            </p>
            <ul className="space-y-2 text-white/85">
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#93C5FD] transition-colors">
                  GitHub <ArrowUpRight className="size-3.5 opacity-60" />
                </a>
              </li>
              {SITE.linkedin && (
                <li>
                  <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#93C5FD] transition-colors">
                    LinkedIn <ArrowUpRight className="size-3.5 opacity-60" />
                  </a>
                </li>
              )}
              <li>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
                  className="hover:text-[#93C5FD] transition-colors cursor-pointer"
                >
                  Search (⌘K)
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-white/50">
              Local Time
            </p>
            <p className="text-white/90 text-sm">
              <LiveClock timezone={SITE.timezone} />
            </p>
            <p className="text-xs text-white/50">{SITE.location}</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-white/50">
          <p>© {new Date().getFullYear()} {SITE.name}.</p>
          <p className="text-white/70">@{SITE.githubUsername}</p>
        </div>
      </div>
    </footer>
  );
}
