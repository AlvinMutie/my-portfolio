"use client";

import { useEffect, useRef, useState } from "react";
import ActivityTerrain from "@/components/kokonutui/activity-terrain";
import { SITE } from "@/lib/data";

interface ContributionDay {
  date: string;
  count: number;
}

interface GithubActivityTerrainProps {
  username?: string;
  weeks?: number;
  className?: string;
}

export default function GithubActivityTerrain({
  username = SITE.githubUsername,
  weeks = 26,
  className,
}: GithubActivityTerrainProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [flat, setFlat] = useState(true);
  const userOverrodeRef = useRef(false);
  const [liveData, setLiveData] = useState<{
    counts: number[];
    endDate: string;
    isLive: boolean;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
            username
          )}?y=last`
        );
        if (!res.ok) return;
        const json = (await res.json()) as { contributions?: ContributionDay[] };
        const days = json.contributions;
        if (!days || days.length === 0) return;

        const slice = days.slice(-weeks * 7);
        const counts = slice.map((d) => d.count);
        const endDate =
          slice[slice.length - 1]?.date ?? new Date().toISOString().slice(0, 10);

        if (!cancelled && counts.some((c) => c > 0)) {
          setLiveData({ counts, endDate, isLive: true });
        }
      } catch {
        // Fallback to ActivityTerrain's built-in preview dataset if offline
      }
    }

    fetchContributions();
    return () => {
      cancelled = true;
    };
  }, [username, weeks]);

  // Smoothly rise from Flat -> 3D Terrain when scrolling into view,
  // and settle back to Flat when scrolling back up above it.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let raf = 0;
    const updateFromScroll = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // How far the section's center has scrolled into the viewport
      const sectionCenter = rect.top + rect.height * 0.5;
      const inTerrainZone = sectionCenter < vh * 0.72 && rect.bottom > vh * 0.15;

      // Reset manual override once the user scrolls away from the section
      if (rect.top > vh * 0.9 || rect.bottom < vh * 0.05) {
        userOverrodeRef.current = false;
      }

      if (!userOverrodeRef.current) {
        setFlat(!inTerrainZone);
      }
    };

    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const handleFlatChange = (nextFlat: boolean) => {
    userOverrodeRef.current = true;
    setFlat(nextFlat);
  };

  return (
    <div ref={containerRef} className="space-y-2.5">
      <ActivityTerrain
        data={liveData?.counts}
        endDate={liveData?.endDate}
        defaultFlat={true}
        flat={flat}
        onFlatChange={handleFlatChange}
        title={
          liveData?.isLive
            ? `GitHub · @${username}`
            : `GitHub Activity · @${username}`
        }
        className={`max-w-full rounded-2xl border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--foreground)] [--terrain-0:#EFECE4] [--terrain-1:#CBD5F0] [--terrain-2:#7EA2F2] [--terrain-3:#2563EB] [--terrain-4:#1E3A8A] [--terrain-accent:#1D4ED8] [--terrain-text:#78716C] dark:[--terrain-0:#272420] dark:[--terrain-1:#1E3050] dark:[--terrain-2:#2563EB] dark:[--terrain-3:#60A5FA] dark:[--terrain-4:#DBEAFE] dark:[--terrain-accent:#93C5FD] dark:[--terrain-text:#A39B91] ${
          className ?? ""
        }`}
      />
      <p className="text-[11px] font-mono text-[var(--muted)] flex flex-wrap items-center justify-between gap-2 px-1">
        <span>Scroll to morph Flat ↔ 3D Terrain · Drag to orbit</span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`size-1.5 rounded-full ${
              liveData?.isLive ? "bg-emerald-500" : "bg-amber-500"
            }`}
          />
          {liveData?.isLive ? "Live GitHub feed" : "Preview terrain"}
        </span>
      </p>
    </div>
  );
}
