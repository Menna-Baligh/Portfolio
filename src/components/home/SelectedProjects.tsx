import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/content/projects";
import { MotionReveal } from "./MotionReveal";

export function SelectedProjects() {
  return (
    <section
      id="selected-projects"
      className="mx-auto max-w-6xl border-t border-graphite/80 px-6 py-20 sm:py-28"
    >
      <MotionReveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-steel">
              <span>01</span>
              <span aria-hidden="true" className="text-graphite">
                —
              </span>
              <span>SELECTED WORK</span>
            </div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-4xl">
              Selected Projects
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            A selection of systems and products I&apos;ve contributed to and
            built.
          </p>
        </div>
      </MotionReveal>

      <div className="mt-12 divide-y divide-graphite/80 border-y border-graphite/80">
        {featuredProjects.map((project, index) => (
          <MotionReveal key={project.slug} delay={index * 0.05}>
            <Link
              href={`/projects/${project.slug}`}
              className="group grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-charcoal/40 sm:grid-cols-12 sm:items-center sm:gap-6 sm:px-4"
            >
              <div className="flex items-center gap-4 sm:col-span-4">
                <span className="font-mono text-xs text-steel">
                  {project.number}
                </span>
                <h3 className="font-heading text-xl font-medium tracking-tight text-pearl transition-colors group-hover:text-silver">
                  {project.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-muted sm:col-span-5">
                {project.summary}
              </p>

              <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                <span className="font-mono text-xs text-steel">
                  {project.type}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-steel transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pearl"
                  aria-hidden="true"
                />
              </div>
            </Link>
          </MotionReveal>
        ))}
      </div>

      <MotionReveal delay={0.12}>
        <div className="mt-8 flex justify-end">
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-silver transition-colors hover:text-pearl"
          >
            View All Projects
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </MotionReveal>
    </section>
  );
}
