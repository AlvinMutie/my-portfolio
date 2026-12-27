"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, Menu, X } from "lucide-react";
import SwitchButton from "@/components/kokonutui/switch-button";
import { SITE } from "@/lib/data";

const BASE_PATH = process.env.NODE_ENV === "production" ? "/my-portfolio" : "";

const NAV_LINKS = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname() || "/";
  const normalized = pathname.replace(/^\/my-portfolio/, "") || "/";
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-3">
        <Link href="/" className="inline-flex items-center gap-2.5 group shrink-0">
          <span className="size-8 rounded-lg overflow-hidden border border-[var(--border)] bg-white dark:bg-[#11100F] flex items-center justify-center transition-transform group-hover:-rotate-3">
            <img
              src={`${BASE_PATH}/logo.jpg`}
              alt={`${SITE.name} logo`}
              className="w-full h-full object-cover scale-[1.35] dark:invert"
            />
          </span>
          <span className="font-semibold text-sm tracking-tight whitespace-nowrap">
            {SITE.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active =
              normalized === link.href ||
              (link.href !== "/" && normalized.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[12px] font-mono uppercase tracking-wider transition-colors ${
                  active
                    ? "text-[var(--accent)] font-semibold"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 size-1 rounded-full bg-[var(--accent)]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full border border-[var(--border)] text-[10px] font-mono text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Search className="size-3.5" />
            <span className="hidden lg:inline">⌘K</span>
          </button>

          <SwitchButton size="sm" showLabel={false} />

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            className="md:hidden inline-flex items-center justify-center size-8 rounded-full border border-[var(--border)] text-[var(--foreground)] cursor-pointer"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--background)] px-5 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-mono uppercase tracking-wider py-1 text-[var(--foreground)] hover:text-[var(--accent)]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
