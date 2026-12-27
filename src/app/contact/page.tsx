"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { BalloonText } from "@/components/kokonutui/balloon-text";
import LiveClock from "@/components/ui/LiveClock";
import { SITE } from "@/lib/data";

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
    <main className="linen-cobalt text-white flex-1 min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-x-clip">
      <section className="max-w-4xl mx-auto w-full px-4 sm:px-6 md:px-10 py-16 sm:py-24 space-y-12">
        {/* KokonutUI BalloonText on Alvin Mutie */}
        <div className="w-full flex flex-col items-start">
          <BalloonText
            text={SITE.name}
            color="#E0EDFF"
            size={84}
            interactive={true}
            className="w-full min-h-[120px] sm:min-h-[150px]"
          />
        </div>

        {/* Ryan Brewer inspired 2-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-4 space-y-2">
            <p className="text-lg font-medium tracking-tight text-white">
              Contact
            </p>
            <p className="text-sm text-white/75">{SITE.location}</p>
            <p className="text-xs text-white/65 pt-1">
              <LiveClock timezone={SITE.timezone} />
            </p>
          </div>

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
              If you&apos;d like to reach out about a project, collaboration, or opportunity, email me directly at{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="underline decoration-white/75 underline-offset-4 hover:decoration-white font-medium transition-colors break-all"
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
    </main>
  );
}
