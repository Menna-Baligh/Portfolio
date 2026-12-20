import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { MotionReveal } from "@/components/motion/MotionReveal";

export function ClosingCTA() {
  return (
    <section className="border-t border-graphite/80 bg-charcoal/30">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <MotionReveal>
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-5xl">
                {profile.closingHeadline}
              </h2>
              <p className="text-base text-muted sm:text-lg">
                {profile.closingSupportingText}
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 border border-silver bg-pearl px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-obsidian transition-colors hover:bg-silver"
            >
              Let&apos;s Talk
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
