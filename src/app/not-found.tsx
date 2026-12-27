import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="max-w-2xl mx-auto w-full px-5 py-28 text-center space-y-6">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent)]">
        404
      </p>
      <h1 className="editorial-serif text-5xl sm:text-6xl">
        Page not found.
      </h1>
      <p className="text-sm text-[var(--muted)]">
        The page you are looking for doesn&apos;t exist.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium bg-[var(--espresso)] dark:bg-[#F5F2EB] text-[#FDFCF8] dark:text-[#11100F] hover:bg-[var(--accent)] transition-colors"
      >
        <ArrowLeft className="size-4" /> Return home
      </Link>
    </main>
  );
}
