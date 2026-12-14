import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { MotionReveal } from "./MotionReveal";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pb-28 sm:pt-28 lg:pt-32">
      <MotionReveal>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-steel">
          <span>{profile.title}</span>
          <span aria-hidden="true" className="text-graphite">
            /
          </span>
          <span>{profile.focus}</span>
          <span aria-hidden="true" className="text-graphite">
            /
          </span>
          <span>{profile.location}</span>
          <span aria-hidden="true" className="text-graphite">
            /
          </span>
          <span className="text-silver">Availability: Open to opportunities</span>
        </div>
      </MotionReveal>

      <MotionReveal delay={0.08}>
        <h1 className="mt-8 max-w-4xl font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-pearl sm:text-6xl lg:text-7xl">
          {profile.heroHeadline}
        </h1>
      </MotionReveal>

      <MotionReveal delay={0.16}>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
          {profile.heroSupportingText}
        </p>
      </MotionReveal>

      <MotionReveal delay={0.24}>
        <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-graphite/80 pt-8">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2.5 border border-silver bg-pearl px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-obsidian transition-colors hover:bg-silver"
          >
            Explore My Work
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 border border-graphite bg-charcoal/70 px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-pearl transition-colors hover:border-steel hover:bg-graphite/60"
          >
            Let&apos;s Connect
          </Link>
        </div>
      </MotionReveal>
    </section>
  );
}
