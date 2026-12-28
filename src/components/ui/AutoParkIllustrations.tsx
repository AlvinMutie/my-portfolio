"use client";

import { cn } from "@/lib/utils";

/** Top-down CAD-style architectural illustration of the 12-bay AutoPark lot,
 *  showing parked EVs, open bays, crosswalk, radar sweep, and reverse-park curve. */
export function AutoParkLotIllustration({
  className,
}: {
  className?: string;
}) {
  const rowA = [
    { id: "A1", occupied: true, color: "#475569" },
    { id: "A2", occupied: false, ev: true },
    { id: "A3", occupied: true, color: "#334155" },
    { id: "A4", occupied: true, color: "#1E293B" },
    { id: "A5", occupied: false },
    { id: "A6", occupied: true, color: "#64748B" },
  ];

  const rowB = [
    { id: "B1", occupied: true, color: "#334155" },
    { id: "B2", occupied: false, target: true },
    { id: "B3", occupied: false },
    { id: "B4", occupied: true, color: "#475569" },
    { id: "B5", occupied: true, color: "#1E293B" },
    { id: "B6", occupied: false },
  ];

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-3xl border border-[var(--border)] bg-[#EEF3FB] dark:bg-[#0F1726] p-4 sm:p-6 md:p-8 select-none",
        className
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 paper-grain opacity-65" />

      {/* Subtle top-left badge */}
      <div className="relative z-10 flex items-center justify-between gap-3 mb-4 text-[10px] font-mono uppercase tracking-widest text-[#334155]/80 dark:text-slate-400">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-[#1D4ED8] dark:bg-[#60A5FA]" />
          AutoPark · 12-Bay Lot Schematic
        </span>
        <span className="hidden sm:inline">Bay B2 Selected · 5 Open / 7 Occupied</span>
      </div>

      <svg
        viewBox="0 0 880 420"
        className="relative z-10 w-full h-auto block"
        role="img"
        aria-label="Illustration of the 12-bay AutoPark 3D lot showing Row A, Row B, crosswalk, parked cars, autonomous EV radar rings, and reverse-perpendicular parking trajectory into bay B2"
      >
        <defs>
          <radialGradient id="lidarSweep" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.28" />
            <stop offset="65%" stopColor="#3B82F6" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </radialGradient>
          <marker
            id="pathArrow"
            viewBox="0 0 10 10"
            refX="7"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1D4ED8" />
          </marker>
        </defs>

        {/* Outer Lot Asphalt Canvas */}
        <rect
          x="24"
          y="22"
          width="832"
          height="376"
          rx="20"
          className="fill-[#1E2530] dark:fill-[#0B1018]"
          stroke="#334155"
          strokeWidth="1.5"
        />

        {/* North Sidewalk / Overhang */}
        <rect
          x="24"
          y="22"
          width="832"
          height="26"
          rx="20"
          className="fill-[#CBD5E1] dark:fill-[#1E293B]"
        />
        <rect
          x="24"
          y="36"
          width="832"
          height="12"
          className="fill-[#CBD5E1] dark:fill-[#1E293B]"
        />

        {/* Crosswalk (West Access) */}
        <g opacity="0.85">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x="56"
              y={162 + i * 16}
              width="34"
              height="8"
              rx="2"
              fill="#E2E8F0"
            />
          ))}
        </g>

        {/* Center Lane Dashed Line */}
        <line
          x1="120"
          y1="210"
          x2="824"
          y2="210"
          stroke="#64748B"
          strokeWidth="2"
          strokeDasharray="10 12"
          opacity="0.55"
        />

        {/* Row A Parking Bays */}
        {rowA.map((bay, i) => {
          const x = 148 + i * 112;
          return (
            <g key={bay.id}>
              <rect
                x={x}
                y="60"
                width="96"
                height="108"
                rx="8"
                fill={bay.ev ? "rgba(16, 185, 129, 0.12)" : "rgba(148, 163, 184, 0.05)"}
                stroke={bay.ev ? "#10B981" : "#64748B"}
                strokeWidth="1.4"
                strokeDasharray={bay.occupied ? undefined : "5 4"}
              />
              {/* Wheel stop */}
              <rect x={x + 22} y="68" width="52" height="5" rx="2.5" fill="#94A3B8" opacity="0.6" />
              {/* Bay Label */}
              <text
                x={x + 48}
                y="156"
                textAnchor="middle"
                fontSize="11"
                fontFamily="monospace"
                fill={bay.ev ? "#34D399" : "#94A3B8"}
                fontWeight="600"
              >
                {bay.id}
                {bay.ev ? " · EV" : ""}
              </text>
              {/* Parked Car */}
              {bay.occupied && (
                <g transform={`translate(${x + 20}, 78)`}>
                  <rect width="56" height="82" rx="12" fill={bay.color} stroke="#94A3B8" strokeWidth="1" opacity="0.92" />
                  <rect x="8" y="16" width="40" height="18" rx="5" fill="#0F172A" opacity="0.65" />
                  <rect x="10" y="54" width="36" height="14" rx="4" fill="#0F172A" opacity="0.55" />
                  <rect x="8" y="2" width="10" height="3" rx="1.5" fill="#FDE68A" opacity="0.7" />
                  <rect x="38" y="2" width="10" height="3" rx="1.5" fill="#FDE68A" opacity="0.7" />
                </g>
              )}
            </g>
          );
        })}

        {/* Row B Parking Bays */}
        {rowB.map((bay, i) => {
          const x = 148 + i * 112;
          return (
            <g key={bay.id}>
              <rect
                x={x}
                y="252"
                width="96"
                height="108"
                rx="8"
                fill={bay.target ? "rgba(29, 78, 216, 0.2)" : "rgba(148, 163, 184, 0.05)"}
                stroke={bay.target ? "#60A5FA" : "#64748B"}
                strokeWidth={bay.target ? "2.2" : "1.4"}
                strokeDasharray={bay.occupied ? undefined : "5 4"}
              />
              {/* Wheel stop */}
              <rect x={x + 22} y="346" width="52" height="5" rx="2.5" fill="#94A3B8" opacity="0.6" />
              {/* Bay Label */}
              <text
                x={x + 48}
                y="270"
                textAnchor="middle"
                fontSize="11"
                fontFamily="monospace"
                fill={bay.target ? "#93C5FD" : "#94A3B8"}
                fontWeight="700"
              >
                {bay.id}
                {bay.target ? " · TARGET" : ""}
              </text>
              {/* Target outline ghost */}
              {bay.target && (
                <rect
                  x={x + 20}
                  y="278"
                  width="56"
                  height="64"
                  rx="10"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                  opacity="0.9"
                />
              )}
              {/* Parked Car */}
              {bay.occupied && (
                <g transform={`translate(${x + 20}, 264)`}>
                  <rect width="56" height="76" rx="12" fill={bay.color} stroke="#94A3B8" strokeWidth="1" opacity="0.92" />
                  <rect x="8" y="42" width="40" height="17" rx="5" fill="#0F172A" opacity="0.65" />
                  <rect x="10" y="14" width="36" height="13" rx="4" fill="#0F172A" opacity="0.55" />
                </g>
              )}
            </g>
          );
        })}

        {/* Rejected Colliding Candidate Path (red dashed) */}
        <path
          d="M 480 212 C 410 212, 345 225, 308 308"
          fill="none"
          stroke="#F43F5E"
          strokeWidth="1.8"
          strokeDasharray="5 5"
          opacity="0.55"
        />

        {/* Winning Reverse-Perpendicular Trajectory */}
        <path
          d="M 556 206 C 470 206, 425 212, 385 212 C 335 212, 308 242, 308 304"
          fill="none"
          stroke="#60A5FA"
          strokeWidth="3.5"
          strokeLinecap="round"
          markerEnd="url(#pathArrow)"
        />
        <path
          d="M 556 206 C 470 206, 425 212, 385 212 C 335 212, 308 242, 308 304"
          fill="none"
          stroke="#DBEAFE"
          strokeWidth="1.2"
          strokeDasharray="6 8"
        />

        {/* Traffic Cone */}
        <g transform="translate(468, 250)">
          <circle r="8" fill="#F97316" opacity="0.92" />
          <circle r="4" fill="#FFF7ED" />
        </g>

        {/* Autonomous EV + LiDAR Radar Sweep */}
        <g transform="translate(596, 206)">
          {/* Radar sweep glow */}
          <circle r="76" fill="url(#lidarSweep)" />
          <circle r="54" fill="none" stroke="#60A5FA" strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />
          <circle r="34" fill="none" stroke="#93C5FD" strokeWidth="1" opacity="0.35" />

          {/* Swept car body (horizontal, facing left into lot) */}
          <rect x="-42" y="-22" width="84" height="44" rx="12" fill="#2563EB" stroke="#BFDBFE" strokeWidth="1.5" />
          {/* Windshield & cabin */}
          <rect x="-24" y="-16" width="38" height="32" rx="7" fill="#0F172A" opacity="0.78" />
          {/* LiDAR dome */}
          <circle cx="0" cy="0" r="5" fill="#93C5FD" stroke="#FFFFFF" strokeWidth="1.2" />
          {/* Headlights */}
          <rect x="-42" y="-16" width="3" height="9" rx="1" fill="#FEF08A" />
          <rect x="-42" y="7" width="3" height="9" rx="1" fill="#FEF08A" />
        </g>

        {/* Legend pills inside canvas */}
        <g transform="translate(40, 376)" fontSize="10" fontFamily="monospace" fill="#CBD5E1">
          <circle cx="6" cy="0" r="4" fill="#60A5FA" />
          <text x="16" y="3">Winning Reverse Arc</text>
          <circle cx="152" cy="0" r="4" fill="#F43F5E" />
          <text x="162" y="3">Rejected (OBB Hit)</text>
          <circle cx="294" cy="0" r="4" fill="#F97316" />
          <text x="304" y="3">Dynamic Cone</text>
          <circle cx="404" cy="0" r="4" fill="#10B981" />
          <text x="414" y="3">EV Bay</text>
        </g>
      </svg>
    </div>
  );
}

/** Editorial illustration explaining candidate curve sampling + SAT OBB collision checking. */
export function AutoParkPlannerIllustration() {
  return (
    <div className="relative rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:p-6 space-y-4">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[var(--muted)]">
        <span>Planner Debug View (Key: D)</span>
        <span className="text-[var(--accent)]">11 / 35 Valid Candidates</span>
      </div>

      <svg
        viewBox="0 0 560 220"
        className="w-full h-auto block rounded-xl bg-[#F8FAFC] dark:bg-[#0E1522] border border-[var(--border)]"
        role="img"
        aria-label="Diagram comparing rejected red colliding path curves, valid slate candidate curves, and the winning blue path with swept vehicle bounding boxes"
      >
        {/* Subtle blueprint grid */}
        <g stroke="#94A3B8" strokeWidth="0.5" opacity="0.22">
          {Array.from({ length: 14 }).map((_, i) => (
            <line key={`v-${i}`} x1={i * 40} y1="0" x2={i * 40} y2="220" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h-${i}`} x1="0" y1={i * 40} x2="560" y2={i * 40} />
          ))}
        </g>

        {/* Obstacle Box (Parked Car / Cone) */}
        <rect
          x="196"
          y="128"
          width="68"
          height="78"
          rx="10"
          fill="#475569"
          opacity="0.22"
          stroke="#475569"
          strokeWidth="1.4"
        />
        <text x="230" y="172" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#475569">
          OBSTACLE
        </text>

        {/* Rejected colliding curves */}
        <path d="M 468 62 C 360 62, 275 78, 232 145" fill="none" stroke="#EF4444" strokeWidth="1.6" strokeDasharray="4 4" opacity="0.7" />
        <path d="M 468 62 C 375 58, 290 88, 250 156" fill="none" stroke="#EF4444" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.5" />

        {/* Valid runner-up curves */}
        <path d="M 468 62 C 380 62, 340 82, 336 168" fill="none" stroke="#64748B" strokeWidth="1.5" opacity="0.48" />
        <path d="M 468 62 C 365 62, 315 88, 302 174" fill="none" stroke="#64748B" strokeWidth="1.5" opacity="0.48" />

        {/* Swept OBB chassis footprints along winning path */}
        {[
          { x: 422, y: 62, r: 0 },
          { x: 374, y: 68, r: -14 },
          { x: 338, y: 92, r: -42 },
          { x: 320, y: 128, r: -72 },
          { x: 318, y: 168, r: -90 },
        ].map((p, idx) => (
          <g key={idx} transform={`translate(${p.x}, ${p.y}) rotate(${p.r})`}>
            <rect
              x="-24"
              y="-12"
              width="48"
              height="24"
              rx="4"
              fill="rgba(29, 78, 216, 0.1)"
              stroke="#1D4ED8"
              strokeWidth="1.1"
              opacity={0.45 + idx * 0.12}
            />
          </g>
        ))}

        {/* Winning curve */}
        <path
          d="M 468 62 C 378 62, 318 82, 318 176"
          fill="none"
          stroke="#1D4ED8"
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {/* Labels */}
        <g fontSize="9.5" fontFamily="monospace">
          <text x="14" y="24" fill="#EF4444">● Colliding (rejected by SAT)</text>
          <text x="14" y="40" fill="#64748B">● Valid runners-up</text>
          <text x="14" y="56" fill="#1D4ED8" fontWeight="600">● Winning swept trajectory</text>
        </g>
      </svg>
    </div>
  );
}

/** Clean editorial representation of AutoPark's live telemetry HUD. */
export function AutoParkTelemetryCard() {
  const stats = [
    { label: "Open / Occ", value: "5 / 7" },
    { label: "Target Bay", value: "B2" },
    { label: "Min Clearance", value: "0.96 m" },
    { label: "Planner Set", value: "11 / 35" },
  ];

  return (
    <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 sm:p-6 space-y-5">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-[var(--muted)]">
        <span>Live Telemetry HUD</span>
        <span className="px-2 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
          Ready
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-3"
          >
            <p className="text-[10px] font-mono uppercase tracking-wider text-[var(--muted)]">
              {s.label}
            </p>
            <p className="text-lg font-mono font-semibold text-[var(--foreground)] mt-0.5 tabular-nums">
              {s.value}
            </p>
          </div>
        ))}
      </div>

      {/* Sparkline illustration */}
      <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5 space-y-2">
        <div className="flex items-center justify-between text-[10px] font-mono text-[var(--muted)]">
          <span>Steering angle (δ) &amp; velocity (v) trace</span>
          <span>ISO · TOP · CHASE</span>
        </div>
        <svg viewBox="0 0 420 52" className="w-full h-12" fill="none">
          <path
            d="M0 38 C 40 38, 60 12, 110 14 C 160 16, 195 42, 250 38 C 300 34, 330 22, 375 26 L 420 26"
            stroke="#1D4ED8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M0 44 C 55 44, 85 24, 150 20 C 215 16, 265 20, 320 34 C 355 42, 385 44, 420 44"
            stroke="#64748B"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}

/** 3-step horizontal architecture diagram showing how AutoPark runs each frame. */
export function AutoParkPipelineIllustration() {
  const steps = [
    {
      num: "01",
      title: "Detect & Score",
      detail: "Checks 12 bays against live vehicle and cone bounds.",
    },
    {
      num: "02",
      title: "Sample & Validate",
      detail: "Generates S-curve + reverse arcs and runs SAT OBB collision checks.",
    },
    {
      num: "03",
      title: "Steer & Yield",
      detail: "Drives kinematics smoothly and decelerates when pedestrians cross.",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {steps.map((step) => (
        <div
          key={step.num}
          className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-5 space-y-2"
        >
          <p className="font-mono text-[11px] font-semibold text-[var(--accent)]">
            {step.num}
          </p>
          <h3 className="font-semibold text-base text-[var(--foreground)]">
            {step.title}
          </h3>
          <p className="text-sm text-[var(--muted)] leading-relaxed">
            {step.detail}
          </p>
        </div>
      ))}
    </div>
  );
}
