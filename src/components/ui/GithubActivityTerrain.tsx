"use client";

import { useEffect, useState } from "react";
import ActivityTerrain from "@/components/kokonutui/activity-terrain";
import { SITE } from "@/lib/data";

interface ContributionDay {
  date: string;
  count: number;
}

interface GithubActivityTerrainProps {
  username?: string;
  weeks?: number;
  defaultFlat?: boolean;
  className?: string;
}

export default function GithubActivityTerrain({
  username = SITE.githubUsername,
  weeks = 26,
  defaultFlat = false,
  className,
}: GithubActivityTerrainProps) {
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
        const endDate = slice[slice.length - 1]?.date ?? new Date().toISOString().slice(0, 10);

        if (!cancelled && counts.some((c) => c > 0)) {
          setLiveData({ counts, endDate, isLive: true });
        }
      } catch {
        // Gracefully fall back to ActivityTerrain's built-in dataset
      }
    }

    fetchContributions();
    return () => {
      cancelled = true;
    };
  }, [username, weeks]);

  return (
    <div className="space-y-2.5">
      <ActivityTerrain
        data={liveData?.counts}
        endDate={liveData?.endDate}
        defaultFlat={defaultFlat}
        title={
          liveData?.isLive
            ? `GitHub · @${username}`
            : `GitHub Activity · @${username}`
        }
        className={`max-w-full rounded-2xl border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--foreground)] [--terrain-0:#EFECE4] [--terrain-1:#CBD5F0] [--terrain-2:#7EA2F2] [--terrain-3:#2563EB] [--terrain-4:#1E3A8A] [--terrain-accent:#2A1E17] [--terrain-text:#78716C] dark:[--terrain-0:#272420] dark:[--terrain-1:#1E3050] dark:[--terrain-2:#2563EB] dark:[--terrain-3:#60A5FA] dark:[--terrain-4:#DBEAFE] dark:[--terrain-accent:#F59E0B] dark:[--terrain-text:#A39B91] ${
          className ?? ""
        }`}
      />
      <p className="text-[11px] font-mono text-[var(--muted)] flex items-center justify-between px-1">
        <span>Drag to orbit · Flick between flat &amp; 3D terrain</span>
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
