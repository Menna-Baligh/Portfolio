import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col items-start justify-center px-6 py-28 sm:py-36">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-steel">
        404 — Page Not Found
      </p>
      <h1 className="mt-4 font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-5xl">
        This page could not be found.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
        The requested route does not exist or may have been moved.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 border border-graphite bg-charcoal px-5 py-2.5 font-mono text-xs font-medium text-pearl transition-colors hover:border-steel hover:bg-graphite"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Home
      </Link>
    </main>
  );
}
