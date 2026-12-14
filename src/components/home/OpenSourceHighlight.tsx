import { ArrowUpRight } from "lucide-react";
import { contributions } from "@/content/contributions";
import { MotionReveal } from "./MotionReveal";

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

      <MotionReveal delay={0.08}>
        <div className="mt-12 border border-graphite/80 bg-charcoal/40 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-graphite/80 pb-5">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="text-pearl">{featured.repository}</span>
              <span aria-hidden="true" className="text-graphite">
                /
              </span>
              <span className="text-silver">{featured.pullRequest}</span>
              <span aria-hidden="true" className="text-graphite">
                /
              </span>
              <span className="text-steel">{featured.contributionType}</span>
            </div>

            <span className="border border-graphite bg-obsidian px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-silver">
              {featured.status}
            </span>
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
            {featured.description}
          </p>

          <div className="mt-6">
            <a
              href={featured.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-silver transition-colors hover:text-pearl"
            >
              View Pull Request on GitHub
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
