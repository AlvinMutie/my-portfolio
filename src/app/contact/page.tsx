"use client";

import { useState } from "react";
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

        {/* Natural, in-person Ryan Brewer style 2-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          <div className="md:col-span-4 space-y-1.5">
            <p className="text-lg font-medium tracking-tight text-white">
              Say hello
            </p>
            <p className="text-sm text-white/75">{SITE.location}</p>
            <p className="text-xs text-white/65 pt-1">
              <LiveClock timezone={SITE.timezone} />
            </p>
          </div>

          <div className="md:col-span-8 space-y-5 text-base sm:text-[17px] leading-[1.7] text-white/95 font-normal">
            <p>
              Hey, I&apos;m glad you stopped by. If you have an idea you want to bounce around, something you&apos;re trying to build, or just want to talk tech for a bit, feel free to write to me.
            </p>

            <p>
              I read every message myself, and I always appreciate a straightforward email. You can reach me directly at{" "}
              <a
                href={`mailto:${SITE.email}`}
                className="underline decoration-white/75 underline-offset-4 hover:decoration-white font-medium transition-colors break-all"
              >
                {SITE.email}
              </a>
              .
            </p>

            <p className="text-white/80 text-sm sm:text-base">
              I&apos;m in Nairobi right now, so whenever you send something over, I&apos;ll get back to you as soon as I&apos;m at my desk.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-4 text-sm">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              >
                {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
                <span>{copied ? "Copied to clipboard" : "Copy email"}</span>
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
