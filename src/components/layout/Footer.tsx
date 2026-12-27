"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import LiveClock from "@/components/ui/LiveClock";
import { SITE } from "@/lib/data";

const ASCII_ART = `
   ___    __ _    __ ____ _   __
  / _ |  / /| |  / //  _// | / /
 / __ | / / | | / / / / /  |/ /
/_/ |_|/_/  |___/ /___//_/|_/
`.trimStart();

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-gradient-to-b from-[#FDFCF8] via-[#DCE9FE] to-[#93C5FD] dark:from-[#11100F] dark:via-[#11203D] dark:to-[#0A162C] text-[#0F172A] dark:text-[#F1F5F9] transition-colors">
      <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-10 pt-16 pb-10 space-y-12">
        {/* ASCII Art + Closing Prompt */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[#0F172A]/12 dark:border-white/15 pb-12">
          <div className="space-y-4">
            <pre
              aria-label="Alvin Mutie ASCII wordmark"
              className="font-mono text-[10px] sm:text-xs leading-[1.2] text-[#1D4ED8] dark:text-[#93C5FD] select-none overflow-x-auto"
            >
              {ASCII_ART}
            </pre>
            <p className="text-sm text-[#334155] dark:text-slate-300 max-w-md leading-relaxed">
              Building thoughtful web platforms and open-source tools from {SITE.location}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${SITE.email}`}
              className="text-sm font-mono underline underline-offset-4 hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors"
            >
              {SITE.email}
            </a>
            <CopyEmailButton
              email={SITE.email}
              className="border-[#0F172A]/20 dark:border-white/25 text-[#0F172A] dark:text-slate-100 hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:hover:border-[#93C5FD] dark:hover:text-[#93C5FD]"
            />
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#334155]/70 dark:text-slate-400">
              Navigate
            </p>
            <ul className="space-y-2 text-[#1E293B] dark:text-slate-200">
              <li><Link href="/" className="hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors">Home</Link></li>
              <li><Link href="/projects" className="hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors">Work</Link></li>
              <li><Link href="/about" className="hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#334155]/70 dark:text-slate-400">
              Shipped
            </p>
            <ul className="space-y-2 text-[#1E293B] dark:text-slate-200">
              <li>
                <a href="https://shuleniadvantage.co.ke" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors">
                  Shuleni Advantage <ArrowUpRight className="size-3 opacity-60" />
                </a>
              </li>
              <li>
                <a href="https://kaziniadvantage.co.ke" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors">
                  Kazini Advantage <ArrowUpRight className="size-3 opacity-60" />
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#334155]/70 dark:text-slate-400">
              Connect
            </p>
            <ul className="space-y-2 text-[#1E293B] dark:text-slate-200">
              <li>
                <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors">
                  GitHub <ArrowUpRight className="size-3.5 opacity-60" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
                  className="hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors cursor-pointer"
                >
                  Search (⌘K)
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#334155]/70 dark:text-slate-400">
              Local Time
            </p>
            <p className="text-[#0F172A] dark:text-slate-100 text-sm">
              <LiveClock timezone={SITE.timezone} />
            </p>
            <p className="text-xs text-[#334155]/80 dark:text-slate-400">{SITE.location}</p>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-[#0F172A]/12 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[#334155]/80 dark:text-slate-400">
          <p>© {new Date().getFullYear()} {SITE.name}.</p>
          <p>@{SITE.githubUsername}</p>
        </div>
      </div>
    </footer>
  );
}
