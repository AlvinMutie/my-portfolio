"use client";

import { STACK_ITEMS, type StackItem } from "@/lib/data";

function TechIcon({ id, color }: { id: string; color: string }) {
  // Crisp minimalist inline SVG marks sized cleanly for hover-expand badges
  switch (id) {
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="4" fill={color} />
          <text x="12" y="16" textAnchor="middle" fill="#fff" fontSize="9.5" fontWeight="700" fontFamily="monospace">TS</text>
        </svg>
      );
    case "javascript":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="4" fill="#FACC15" />
          <text x="12" y="16" textAnchor="middle" fill="#1C1917" fontSize="9.5" fontWeight="700" fontFamily="monospace">JS</text>
        </svg>
      );
    case "react":
    case "reactnative":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke={color} strokeWidth="1.6">
          <circle cx="12" cy="12" r="2" fill={color} />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <circle cx="12" cy="12" r="9.5" className="fill-zinc-900 dark:fill-zinc-100" />
          <path d="M8.5 16V8l8.2 10.2M15.5 8v5" className="stroke-white dark:stroke-zinc-900" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "vite":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <path d="M20.5 4.5 12.6 20a.7.7 0 0 1-1.2 0L3.5 4.5a.7.7 0 0 1 .7-1l7.8 1.5 7.8-1.5a.7.7 0 0 1 .7 1Z" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.6" />
          <path d="M13 3.5 10.5 13h3.2L11.5 19" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill={color}>
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
        </svg>
      );
    case "html":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3Z" fill={color} fillOpacity="0.18" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M8 8h8l-.4 4H8.8l.3 3.5L12 16.5l2.9-1 .2-1.8" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "framer":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill={color}>
          <path d="M5 3h14v6h-7L5 3Zm0 6h7l7 6H5V9Zm0 6h7v6l-7-6Z" />
        </svg>
      );
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none">
          <path d="M12 3c-4 0-3.8 1.8-3.8 1.8v2.2h4v1H6.5S4 7.7 4 12s2.2 4 2.2 4h1.5v-2.2S7.6 11.5 10 11.5h4s2.2 0 2.2-2.2V5.2S16.5 3 12 3Z" fill="#3776AB" />
          <path d="M12 21c4 0 3.8-1.8 3.8-1.8V17h-4v-1h5.7s2.5.3 2.5-4-2.2-4-2.2-4h-1.5v2.2s.1 2.3-2.3 2.3h-4s-2.2 0-2.2 2.2v4.1S7.5 21 12 21Z" fill="#FACC15" />
          <circle cx="10" cy="5.5" r="0.8" fill="#fff" />
          <circle cx="14" cy="18.5" r="0.8" fill="#1C1917" />
        </svg>
      );
    case "flask":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 3h6M10 3v5.5L5.2 17a2 2 0 0 0 1.8 3h10a2 2 0 0 0 1.8-3L14 8.5V3" />
          <path d="M7.5 14.5h9" stroke={color} />
        </svg>
      );
    case "laravel":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke={color} strokeWidth="1.6" strokeLinejoin="round">
          <path d="M4 6.5 8 4.5l4 2v7l-4 2-4-2v-7Zm8 4 4-2 4 2v4l-4 2-4-2v-4Z" />
          <path d="M8 15.5v4l4 2 4-2v-3" />
        </svg>
      );
    case "postgresql":
    case "sqlite":
    case "sqlalchemy":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke={color} strokeWidth="1.7">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case "rest":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round">
          <path d="M7 8 3 12l4 4M17 8l4 4-4 4M14 5l-4 14" />
        </svg>
      );
    case "sklearn":
    case "pandas":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round">
          <rect x="4" y="13" width="3.5" height="7" rx="1" fill={color} fillOpacity="0.25" />
          <rect x="10.2" y="7" width="3.5" height="13" rx="1" fill={color} fillOpacity="0.45" />
          <rect x="16.5" y="4" width="3.5" height="16" rx="1" fill={color} fillOpacity="0.7" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke={color} strokeWidth="1.7">
          <circle cx="6" cy="6" r="2.2" />
          <circle cx="6" cy="18" r="2.2" />
          <circle cx="18" cy="10" r="2.2" />
          <path d="M6 8.2v7.6M8.2 6h2.8a4 4 0 0 1 4 4h.8" strokeLinecap="round" />
        </svg>
      );
    case "actions":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8.5" />
          <path d="m10 8.5 5 3.5-5 3.5v-7Z" fill={color} fillOpacity="0.2" />
        </svg>
      );
    case "chrome":
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke={color} strokeWidth="1.7">
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="3" />
          <path d="M12 9h8M9.4 13.5 5.4 6.5M14.6 13.5l-4 7" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round">
          <circle cx="12" cy="12" r="2" fill={color} />
          <path d="M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.5 18.5a9.2 9.2 0 0 1 0-13M18.5 5.5a9.2 9.2 0 0 1 0 13" />
        </svg>
      );
  }
}

const GROUPS: StackItem["group"][] = [
  "Frontend & Mobile",
  "Backend & Data",
  "AI, Networking & Tooling",
];

export default function StackIconGrid() {
  return (
    <div className="space-y-10">
      {GROUPS.map((group) => {
        const items = STACK_ITEMS.filter((s) => s.group === group);
        return (
          <div key={group} className="space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-widest text-[var(--muted)]">
              {group}
            </h3>
            <div className="flex flex-wrap gap-3">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={item.name}
                  className="group relative inline-flex items-center h-12 rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 text-[var(--foreground)] shadow-2xs transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--accent)] hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-default"
                >
                  <TechIcon id={item.id} color={item.color} />
                  <span className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 font-mono text-xs font-medium tracking-tight transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:max-w-[200px] group-hover:pl-2.5 group-hover:opacity-100 group-focus-visible:max-w-[200px] group-focus-visible:pl-2.5 group-focus-visible:opacity-100">
                    {item.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
