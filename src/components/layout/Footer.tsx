"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import AsciiVideo from "@/components/ui/AsciiVideo";
import LiveClock from "@/components/ui/LiveClock";
import { SITE } from "@/lib/data";

const BASE_PATH = process.env.NODE_ENV === "production" ? "/my-portfolio" : "";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[var(--border)] bg-gradient-to-b from-[#FDFCF8] via-[#DCE9FE] to-[#93C5FD] dark:from-[#11100F] dark:via-[#11203D] dark:to-[#0A162C] text-[#0F172A] dark:text-[#F1F5F9] transition-colors">
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-10 pt-12 pb-8 space-y-8">
        {/* Footer Links Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#334155]/70 dark:text-slate-400">
              Navigate
            </p>
            <ul className="space-y-2 text-[#1E293B] dark:text-slate-200">
              <li>
                <Link href="/" className="hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-[10px] uppercase tracking-widest text-[#334155]/70 dark:text-slate-400">
              Shipped
            </p>
            <ul className="space-y-2 text-[#1E293B] dark:text-slate-200">
              <li>
                <a
                  href="https://shuleniadvantage.co.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors"
                >
                  Shuleni <ArrowUpRight className="size-3 opacity-60" />
                </a>
              </li>
              <li>
                <a
                  href="https://kaziniadvantage.co.ke"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors"
                >
                  Kazini <ArrowUpRight className="size-3 opacity-60" />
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
                <a
                  href={SITE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#1D4ED8] dark:hover:text-[#93C5FD] transition-colors"
                >
                  GitHub <ArrowUpRight className="size-3.5 opacity-60" />
                </a>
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

        {/* Bottom Bar: centered copyright with compact ASCII cheetah at bottom right */}
        <div className="relative pt-5 border-t border-[#0F172A]/12 dark:border-white/10 grid grid-cols-1 sm:grid-cols-3 items-end gap-4">
          <p className="hidden sm:block text-[11px] font-mono text-[#334155]/75 dark:text-slate-400">
            {SITE.role} · {SITE.location}
          </p>

          <p className="text-center text-xs font-mono text-[#334155]/90 dark:text-slate-200 pb-0 sm:pb-1">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>

          <div className="justify-self-center sm:justify-self-end shrink-0">
            <AsciiVideo
              src={`${BASE_PATH}/cheetahfooter.mp4`}
              cols={64}
              className="w-[185px] sm:w-[215px] aspect-[16/9]"
              ariaLabel="Running cheetah rendered in ASCII art"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
