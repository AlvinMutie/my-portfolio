"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import CopyEmailButton from "@/components/ui/CopyEmailButton";
import LiveClock from "@/components/ui/LiveClock";
import { SITE } from "@/lib/data";
import { playTick } from "@/lib/sound";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Full-Time Role");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    playTick("click");

    if (SITE.formEndpoint) {
      await fetch(SITE.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, topic, message }),
      }).catch(() => {});
      setSent(true);
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name}`);
    const body = encodeURIComponent(`Hi Alvin,\n\n${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <main className="max-w-5xl mx-auto w-full px-5 md:px-10 py-14 md:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] inline-flex items-center gap-2">
              <span className="size-2 rounded-full bg-emerald-500 animate-pulse" />
              {SITE.availability}
            </p>
            <h1 className="editorial-serif text-5xl sm:text-6xl leading-[0.98]">
              Say hello.
            </h1>
            <p className="text-sm sm:text-base text-[var(--muted)] leading-relaxed">
              Reach out for full-stack roles, freelance builds, or collaborations. Average reply time is {SITE.responseTime}.
            </p>
          </div>

          <div className="border-t border-[var(--border)] divide-y divide-[var(--border)] text-sm">
            <div className="py-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                  Email
                </p>
                <a href={`mailto:${SITE.email}`} className="font-medium truncate block hover:text-[var(--accent)]">
                  {SITE.email}
                </a>
              </div>
              <CopyEmailButton email={SITE.email} />
            </div>

            <div className="py-4 flex items-center justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                  Location &amp; Time
                </p>
                <p className="font-medium">{SITE.location}</p>
              </div>
              <span className="text-xs text-[var(--muted)]">
                <LiveClock timezone={SITE.timezone} />
              </span>
            </div>

            <div className="py-4 flex items-center gap-6 font-mono text-xs uppercase tracking-wider">
              <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--accent)]">
                GitHub <ArrowUpRight className="size-3.5" />
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--accent)]">
                LinkedIn <ArrowUpRight className="size-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-8">
            {sent ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="size-10 text-emerald-600 mx-auto" />
                <h2 className="editorial-serif text-3xl">Message prepared!</h2>
                <p className="text-sm text-[var(--muted)] max-w-sm mx-auto">
                  If your email app didn&apos;t open automatically, email{" "}
                  <a href={`mailto:${SITE.email}`} className="underline text-[var(--accent)]">
                    {SITE.email}
                  </a>{" "}
                  directly.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="px-5 py-2 rounded-full text-xs font-mono uppercase tracking-wider border border-[var(--border-strong)] cursor-pointer"
                >
                  Write another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)]">
                    Topic
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Full-Time Role", "Freelance", "Collaboration", "Just Hi"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          playTick("soft");
                          setTopic(t);
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                          topic === t
                            ? "bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-foreground)]"
                            : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--border-strong)]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="h-11 px-4 rounded-xl border border-[var(--border)] bg-[var(--background)] text-sm outline-none focus:border-[var(--accent)]"
                  />
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-11 px-4 rounded-xl border border-[var(--border)] bg-[var(--background)] text-sm outline-none focus:border-[var(--accent)]"
                  />
                </div>

                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the project, role, or idea..."
                  className="w-full p-4 rounded-xl border border-[var(--border)] bg-[var(--background)] text-sm outline-none focus:border-[var(--accent)] resize-none"
                />

                <button
                  type="submit"
                  className="w-full h-12 rounded-full bg-[var(--espresso)] dark:bg-[#F5F2EB] text-[#FDFCF8] dark:text-[#11100F] hover:bg-[var(--accent)] dark:hover:bg-[var(--accent)] font-medium text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="size-4" /> Send message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
