import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { MotionReveal } from "./MotionReveal";

export function AboutPreview() {
  return (
    <section
      id="about-preview"
      className="mx-auto max-w-6xl border-t border-graphite/80 px-6 py-20 sm:py-28"
    >
      <MotionReveal>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-3 lg:col-span-5">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-steel">
              <span>04</span>
              <span aria-hidden="true" className="text-graphite">
                —
              </span>
              <span>A LITTLE ABOUT ME</span>
            </div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-4xl">
              Building reliable systems, one thoughtful decision at a time.
            </h2>
          </div>

          <div className="space-y-6 lg:col-span-7 lg:pt-7">
            <p className="text-base leading-relaxed text-muted sm:text-lg">
              {profile.aboutSummary}
            </p>
            <div>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-silver transition-colors hover:text-pearl"
              >
                More About Me
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
