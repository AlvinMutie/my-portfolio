"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { playTick } from "@/lib/sound";

export default function NotFound() {
  const [score, setScore] = useState(0);
  const [pos, setPos] = useState({ x: 50, y: 50 });

  const catchDot = () => {
    playTick("click", true);
    setScore((s) => s + 1);
    setPos({
      x: 15 + Math.random() * 70,
      y: 20 + Math.random() * 60,
    });
  };

  return (
    <main className="max-w-3xl mx-auto w-full px-5 py-20 text-center space-y-8">
      <div className="space-y-2">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
          404 · Play Page Not Found
        </p>
        <h1 className="editorial-serif text-5xl sm:text-6xl">
          This page wandered off.
        </h1>
        <p className="text-sm text-[var(--muted)]">
          While you&apos;re here, catch the cobalt dot as many times as you can.
        </p>
      </div>

      {/* Playful Mini-Game Box (Joshua Baker Easter egg) */}
      <div className="relative h-64 w-full rounded-3xl border border-[var(--border)] bg-[var(--surface-elevated)] overflow-hidden paper-grain">
        <span className="absolute top-4 left-5 font-mono text-xs text-[var(--muted)]">
          Score: <strong className="text-[var(--foreground)]">{score}</strong>
        </span>
        <button
          type="button"
          onClick={() => setScore(0)}
          aria-label="Reset score"
          className="absolute top-3.5 right-4 p-1.5 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
        >
          <RotateCcw className="size-3.5" />
        </button>

        <button
          type="button"
          onClick={catchDot}
          aria-label="Catch the dot"
          style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 size-12 rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] shadow-lg font-mono text-[10px] font-semibold transition-all duration-200 hover:scale-110 active:scale-90 cursor-pointer"
        >
          boop
        </button>
      </div>

      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[var(--espresso)] dark:bg-[#F5F2EB] text-[#FDFCF8] dark:text-[#11100F] hover:bg-[var(--accent)] transition-colors"
      >
        <ArrowLeft className="size-4" /> Take me home
      </Link>
    </main>
  );
}
