"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Home,
  FolderOpen,
  User,
  Sprout,
  Clock,
  Wrench,
  Mail,
  SunMoon,
  Volume2,
  VolumeX,
  Copy,
  Check,
  CornerDownLeft,
  ArrowUpRight,
  X,
} from "lucide-react";
import { PROJECTS, SITE } from "@/lib/data";
import { isSoundEnabled, playTick, setSoundEnabled } from "@/lib/sound";

interface ActionItem {
  id: string;
  label: string;
  hint: string;
  group: "Pages" | "Work" | "Actions";
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [copied, setCopied] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    setSoundOn(isSoundEnabled());
    const onSoundChange = (e: Event) => {
      setSoundOn(Boolean((e as CustomEvent<boolean>).detail));
    };
    window.addEventListener("sound-setting-changed", onSoundChange);
    return () => window.removeEventListener("sound-setting-changed", onSoundChange);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    const nextDark = !root.classList.contains("dark");
    root.classList.toggle("dark", nextDark);
    root.style.colorScheme = nextDark ? "dark" : "light";
    localStorage.setItem("theme", nextDark ? "dark" : "light");
    playTick("toggle");
  };

  const toggleSound = () => {
    const next = !isSoundEnabled();
    setSoundEnabled(next);
    if (next) playTick("toggle", true);
  };

  const actions = useMemo<ActionItem[]>(() => {
    return [
      { id: "home", label: "Home", hint: "Overview", group: "Pages", icon: <Home className="size-4" />, run: () => router.push("/") },
      { id: "projects", label: "Projects", hint: "Case studies & index", group: "Pages", icon: <FolderOpen className="size-4" />, run: () => router.push("/projects") },
      { id: "about", label: "About", hint: "Story & timeline", group: "Pages", icon: <User className="size-4" />, run: () => router.push("/about") },
      { id: "garden", label: "Garden", hint: "Notes & experiments", group: "Pages", icon: <Sprout className="size-4" />, run: () => router.push("/garden") },
      { id: "now", label: "Now", hint: "Current focus", group: "Pages", icon: <Clock className="size-4" />, run: () => router.push("/now") },
      { id: "uses", label: "Uses", hint: "Tools & setup", group: "Pages", icon: <Wrench className="size-4" />, run: () => router.push("/uses") },
      { id: "contact", label: "Contact", hint: "Say hello", group: "Pages", icon: <Mail className="size-4" />, run: () => router.push("/contact") },
      ...PROJECTS.filter((p) => !p.locked).map((p) => ({
        id: `proj-${p.slug}`,
        label: p.title,
        hint: p.category,
        group: "Work" as const,
        icon: <ArrowUpRight className="size-4" />,
        run: () => router.push(`/projects/${p.slug}`),
      })),
      {
        id: "copy-email",
        label: copied ? "Email copied!" : "Copy email address",
        hint: SITE.email,
        group: "Actions",
        icon: copied ? <Check className="size-4 text-emerald-600" /> : <Copy className="size-4" />,
        run: () => {
          navigator.clipboard?.writeText(SITE.email).catch(() => {});
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        },
      },
      { id: "theme", label: "Toggle Light / Dark theme", hint: "Appearance", group: "Actions", icon: <SunMoon className="size-4" />, run: toggleTheme },
      {
        id: "sound",
        label: soundOn ? "Mute UI sounds" : "Enable UI sounds",
        hint: soundOn ? "Currently on" : "Currently muted",
        group: "Actions",
        icon: soundOn ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />,
        run: toggleSound,
      },
    ];
  }, [router, copied, soundOn]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelected(0);
  }, [query, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        playTick("soft");
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-command-palette", onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("open-command-palette", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 30);
    else setQuery("");
  }, [open]);

  const runAction = (action: ActionItem) => {
    playTick("click");
    action.run();
    if (action.id !== "copy-email") setOpen(false);
  };

  const groups: ActionItem["group"][] = ["Pages", "Work", "Actions"];

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-start justify-center pt-[13vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-[#1C1917]/40 backdrop-blur-xs"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ type: "spring", stiffness: 420, damping: 34 }}
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] shadow-2xl"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border)]">
              <Search className="size-4 text-[var(--muted)] shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setSelected((i) => (filtered.length ? (i + 1) % filtered.length : 0));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setSelected((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
                  } else if (e.key === "Enter" && filtered[selected]) {
                    e.preventDefault();
                    runAction(filtered[selected]);
                  }
                }}
                placeholder="Jump to a page, project, or action..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--muted)]"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="p-1 rounded-lg text-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
                aria-label="Close"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="max-h-[340px] overflow-y-auto p-2 space-y-3">
              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-[var(--muted)]">
                  No matches for &ldquo;{query}&rdquo;
                </p>
              ) : (
                groups.map((group) => {
                  const items = filtered.filter((a) => a.group === group);
                  if (!items.length) return null;
                  return (
                    <div key={group}>
                      <p className="px-3 pb-1 text-[10px] font-mono uppercase tracking-widest text-[var(--muted)]">
                        {group}
                      </p>
                      <div className="space-y-0.5">
                        {items.map((action) => {
                          const idx = filtered.indexOf(action);
                          const active = idx === selected;
                          return (
                            <button
                              key={action.id}
                              type="button"
                              onMouseEnter={() => setSelected(idx)}
                              onClick={() => runAction(action)}
                              className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer ${
                                active
                                  ? "bg-[var(--accent)] text-[var(--accent-foreground)]"
                                  : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                              }`}
                            >
                              <span className="flex items-center gap-3 min-w-0">
                                <span className="shrink-0 opacity-85">{action.icon}</span>
                                <span className="font-medium truncate">{action.label}</span>
                              </span>
                              <span className={`text-[11px] font-mono shrink-0 flex items-center gap-1.5 ${active ? "opacity-90" : "text-[var(--muted)]"}`}>
                                <span className="hidden sm:inline">{action.hint}</span>
                                {active && <CornerDownLeft className="size-3.5" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2 border-t border-[var(--border)] bg-[var(--surface)] text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
              <span>↑↓ navigate · ↵ select</span>
              <span>esc close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
