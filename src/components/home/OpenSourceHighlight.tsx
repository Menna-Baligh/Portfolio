import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { contributions } from "@/content/contributions";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { PullRequestCard } from "@/components/open-source/PullRequestCard";

export function OpenSourceHighlight() {
  const featured = contributions[0];

  if (!featured) {
    return null;
  }

  return (
    <section
      id="open-source"
      className="mx-auto max-w-6xl border-t border-graphite/80 px-6 py-20 sm:py-28"
    >
      <MotionReveal>
        <div className="space-y-3">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-steel">
            <span>03</span>
            <span aria-hidden="true" className="text-graphite">
              —
            </span>
            <span>OPEN SOURCE</span>
          </div>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-4xl">
            Contributing beyond my own projects.
          </h2>
        </div>
      </MotionReveal>

      <div className="mt-12">
        <PullRequestCard contribution={featured} variant="compact" />
      </div>

      <MotionReveal delay={0.12}>
        <div className="mt-8 flex justify-end">
          <Link
            href="/open-source"
            className="group relative inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-silver transition-colors hover:text-pearl"
          >
            <span className="relative">
              VIEW ALL CONTRIBUTIONS
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-silver transition-transform duration-200 group-hover:scale-x-100"
              />
            </span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </MotionReveal>
    </section>
  );
}
