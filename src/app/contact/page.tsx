"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import LiveClock from "@/components/ui/LiveClock";
import { SITE } from "@/lib/data";

function FlowerGarden() {
  const flowers = [
    { x: 55, stemH: 88, tilt: -5, petal: "#FDFCF8", center: "#FACC15", size: 22 },
    { x: 145, stemH: 112, tilt: 4, petal: "#FDBA74", center: "#7C2D12", size: 26 },
    { x: 235, stemH: 74, tilt: -3, petal: "#FDE047", center: "#92400E", size: 19 },
    { x: 330, stemH: 128, tilt: 3, petal: "#F9A8D4", center: "#FACC15", size: 27 },
    { x: 425, stemH: 96, tilt: -6, petal: "#FDFCF8", center: "#FB923C", size: 23 },
    { x: 520, stemH: 118, tilt: 5, petal: "#BAE6FD", center: "#FDE047", size: 25 },
    { x: 615, stemH: 84, tilt: -2, petal: "#FCA5A5", center: "#FEF08A", size: 21 },
    { x: 710, stemH: 132, tilt: 4, petal: "#FEF08A", center: "#B45309", size: 27 },
    { x: 805, stemH: 92, tilt: -5, petal: "#FDFCF8", center: "#FACC15", size: 23 },
    { x: 900, stemH: 116, tilt: 3, petal: "#C4B5FD", center: "#FEF08A", size: 25 },
    { x: 995, stemH: 80, tilt: -4, petal: "#FDBA74", center: "#7C2D12", size: 21 },
    { x: 1090, stemH: 126, tilt: 5, petal: "#FDFCF8", center: "#FACC15", size: 26 },
    { x: 1185, stemH: 94, tilt: -3, petal: "#F9A8D4", center: "#FDE047", size: 22 },
    { x: 1280, stemH: 110, tilt: 4, petal: "#FEF08A", center: "#92400E", size: 24 },
    { x: 1375, stemH: 86, tilt: -5, petal: "#BAE6FD", center: "#FACC15", size: 22 },
  ];

  return (
    <div aria-hidden="true" className="relative w-full overflow-hidden leading-none select-none mt-auto">
      <svg
        viewBox="0 0 1440 210"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-[150px] sm:h-[190px] block"
      >
        {/* Background blades of grass */}
        <g stroke="#15803D" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.65">
          {Array.from({ length: 36 }).map((_, i) => {
            const x = i * 42 + 12;
            const h = 38 + ((i * 19) % 34);
            const lean = i % 2 === 0 ? -10 : 12;
            return <path key={i} d={`M${x} 195 Q${x + lean / 2} ${195 - h / 2} ${x + lean} ${195 - h}`} />;
          })}
        </g>

        {/* Flowers */}
        {flowers.map((f, idx) => {
          const topY = 190 - f.stemH;
          const headX = f.x + f.tilt * 2.2;
          return (
            <g key={idx}>
              {/* Stem */}
              <path
                d={`M${f.x} 196 Q${f.x + f.tilt} ${190 - f.stemH * 0.5} ${headX} ${topY}`}
                stroke="#16A34A"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Leaves */}
              <ellipse
                cx={f.x + f.tilt - 10}
                cy={190 - f.stemH * 0.38}
                rx="11"
                ry="5"
                transform={`rotate(-28 ${f.x + f.tilt - 10} ${190 - f.stemH * 0.38})`}
                fill="#22C55E"
              />
              <ellipse
                cx={f.x + f.tilt + 10}
                cy={190 - f.stemH * 0.52}
                rx="10"
                ry="4.5"
                transform={`rotate(26 ${f.x + f.tilt + 10} ${190 - f.stemH * 0.52})`}
                fill="#16A34A"
              />
              {/* Petals */}
              <g transform={`translate(${headX}, ${topY})`}>
                {[0, 60, 120, 180, 240, 300].map((angle) => (
                  <ellipse
                    key={angle}
                    cx="0"
                    cy={-f.size * 0.52}
                    rx={f.size * 0.32}
                    ry={f.size * 0.48}
                    transform={`rotate(${angle})`}
                    fill={f.petal}
                  />
                ))}
                {/* Center */}
                <circle r={f.size * 0.28} fill={f.center} />
              </g>
            </g>
          );
        })}

        {/* Dark soil mound across the bottom edge */}
        <path
          d="M0 192 Q180 180 360 190 T720 188 T1080 191 T1440 184 L1440 215 L0 215 Z"
          fill="#271D17"
        />
        <path
          d="M0 202 Q240 196 480 204 T960 200 T1440 203 L1440 215 L0 215 Z"
          fill="#1B1410"
        />
      </svg>
    </div>
  );
}

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <main className="linen-cobalt text-white min-h-[calc(100vh-4rem)] flex flex-col justify-between">
      {/* Ryan Brewer inspired 2-column minimal canvas */}
      <section className="max-w-4xl mx-auto w-full px-6 md:px-10 pt-20 sm:pt-28 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Left column */}
          <div className="md:col-span-4 space-y-2">
            <h1 className="text-xl sm:text-2xl font-medium tracking-tight text-white">
              {SITE.name}
            </h1>
            <p className="text-sm text-white/75">{SITE.location}</p>
            <p className="text-xs text-white/65 pt-1">
              <LiveClock timezone={SITE.timezone} />
            </p>
          </div>

          {/* Right column: concise, high-signal paragraphs with underlined links */}
          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] leading-[1.65] text-white/95 font-normal">
            <p>
              I build web platforms and open-source tools from Nairobi, Kenya, including{" "}
              <a
                href="https://shuleniadvantage.co.ke"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/55 underline-offset-4 hover:decoration-white transition-colors"
              >
                Shuleni Advantage
              </a>{" "}
              and{" "}
              <a
                href="https://kaziniadvantage.co.ke"
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/55 underline-offset-4 hover:decoration-white transition-colors"
              >
                Kazini Advantage
              </a>
              .
            </p>

            <p>
              You can browse my public repositories and code on{" "}
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-white/55 underline-offset-4 hover:decoration-white transition-colors"
              >
                GitHub
              </a>
              , or explore my selected builds on the{" "}
              <Link
                href="/projects"
                className="underline decoration-white/55 underline-offset-4 hover:decoration-white transition-colors"
              >
                Work page
              </Link>
              .
            </p>

            <p>
              If you&apos;d like to reach out about a project, collaboration, or opportunity, send me a note directly at{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="underline decoration-white/75 underline-offset-4 hover:decoration-white font-medium transition-colors"
              >
                {SITE.email}
              </a>
              .
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4 text-sm">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                <span>{copied ? "Email copied" : "Copy email"}</span>
              </button>
              <a
                href={`mailto:${SITE.email}`}
                className="text-white/85 hover:text-white underline decoration-white/40 underline-offset-4 transition-colors"
              >
                Open mail app
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Playful illustrated flower garden planted across the bottom edge */}
      <FlowerGarden />
    </main>
  );
}
