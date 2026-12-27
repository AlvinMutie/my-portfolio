"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Volume2, VolumeX, Sun, Moon, Search, Menu, X } from "lucide-react";
import { isSoundEnabled, playTick, setSoundEnabled } from "@/lib/sound";
import { SITE } from "@/lib/data";

const NAV_LINKS = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/garden", label: "Garden" },
  { href: "/now", label: "Now" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname() || "/";
  const normalized = pathname.replace(/^\/my-portfolio/, "") || "/";
  const [soundOn, setSoundOn] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setSoundOn(isSoundEnabled());
    setIsDark(document.documentElement.classList.contains("dark"));

    const onSound = (e: Event) => setSoundOn(Boolean((e as CustomEvent<boolean>).detail));
    const mo = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains("dark"));
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("sound-setting-changed", onSound);
    return () => {
      mo.disconnect();
      window.removeEventListener("sound-setting-changed", onSound);
    };
  }, []);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) playTick("toggle", true);
  };

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextDark);
    root.style.colorScheme = nextDark ? "dark" : "light";
    localStorage.setItem("theme", nextDark ? "dark" : "light");
    playTick("toggle");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]/88 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-5 md:px-10 h-16 flex items-center justify-between gap-4">
        {/* Left: Emblem + Name */}
        <Link
          href="/"
          onClick={() => playTick("soft")}
          className="inline-flex items-center gap-2.5 group"
        >
          <span className="size-7 rounded-lg bg-[var(--espresso)] dark:bg-[#F5F2EB] text-[#FDFCF8] dark:text-[#11100F] flex items-center justify-center font-mono text-[11px] font-bold transition-transform group-hover:-rotate-6">
            AM
          </span>
          <span className="font-semibold text-sm tracking-tight">{SITE.name}</span>
        </Link>

        {/* Center: Clean Editorial Nav */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const active =
              normalized === link.href ||
              (link.href !== "/" && normalized.startsWith(`${link.href}/`));
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => playTick("soft")}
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

        {/* Right: Sound, ⌘K, Theme, Mobile menu */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundOn ? "Mute UI sounds" : "Enable UI sounds"}
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full border border-[var(--border)] text-[10px] font-mono uppercase tracking-wider text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {soundOn ? <Volume2 className="size-3.5 text-[var(--accent)]" /> : <VolumeX className="size-3.5" />}
            <span>{soundOn ? "Snd On" : "Snd Off"}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playTick("soft");
              window.dispatchEvent(new CustomEvent("open-command-palette"));
            }}
            aria-label="Open command palette"
            className="inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full border border-[var(--border)] text-[10px] font-mono text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Search className="size-3.5" />
            <span className="hidden lg:inline">⌘K</span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex items-center justify-center size-8 rounded-full border border-[var(--border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            {isDark ? <Sun className="size-3.5" /> : <Moon className="size-3.5" />}
          </button>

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

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--border)] bg-[var(--background)] px-5 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => {
                playTick("soft");
                setMobileOpen(false);
              }}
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
