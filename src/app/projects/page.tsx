import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { MotionReveal } from "@/components/motion/MotionReveal";

export const metadata: Metadata = {
  title: {
    absolute: "Projects | Menna Baligh — Backend Developer",
  },
  description:
    "A selection of backend systems, web applications, and collaborative projects built by Menna Baligh.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects | Menna Baligh — Backend Developer",
    description:
      "A selection of backend systems, web applications, and collaborative projects built by Menna Baligh.",
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      {/* Page Hero */}
      <MotionReveal>
        <header className="max-w-3xl space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
            SELECTED WORK &amp; PROJECTS
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-pearl sm:text-5xl lg:text-6xl">
            A collection of things I&apos;ve helped bring to life.
          </h1>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            A selection of backend systems, web applications, and collaborative
            projects built through problem-solving, engineering, and continuous
            learning.
          </p>
        </header>
      </MotionReveal>

      {/* Editorial Projects List */}
      <section aria-label="Projects list" className="mt-16 sm:mt-20">
        <div className="divide-y divide-graphite/80 border-y border-graphite/80">
          {projects.map((project, index) => {
            const isLead = index === 0;
            const showStack =
              !project.needsVerification &&
              project.stack &&
              project.stack.length > 0;

            return (
              <MotionReveal key={project.slug} delay={index * 0.04}>
                <Link
                  href={`/projects/${project.slug}`}
                  className={`group block border-l-2 border-transparent transition-colors duration-200 hover:border-silver/60 hover:bg-charcoal/40 focus-visible:border-silver/60 focus-visible:bg-charcoal/40 sm:px-4 ${
                    isLead ? "py-10 sm:py-12" : "py-8"
                  }`}
                >
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start sm:gap-6">
                    <div className="flex items-baseline gap-4 sm:col-span-4">
                      <span className="font-mono text-xs text-steel transition-colors duration-200 group-hover:text-silver group-focus-visible:text-silver">
                        {project.number}
                      </span>
                      <div className="space-y-1">
                        <h2
                          className={`font-heading font-medium tracking-tight text-pearl transition-colors group-hover:text-silver ${
                            isLead ? "text-2xl sm:text-3xl" : "text-xl"
                          }`}
                        >
                          {project.title}
                        </h2>
                        <p className="font-mono text-xs text-steel">
                          {project.category}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-3 sm:col-span-5">
                      <p className="text-sm leading-relaxed text-muted">
                        {project.summary}
                      </p>
                      {project.collaborationNote && (
                        <p className="font-mono text-xs text-steel">
                          {project.collaborationNote}
                        </p>
                      )}
                      {showStack && project.stack && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="border border-graphite bg-obsidian/60 px-2 py-0.5 font-mono text-[11px] text-silver"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:col-span-3 sm:justify-end">
                      <span className="font-mono text-xs text-steel">
                        {project.type}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-steel transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pearl"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              </MotionReveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}
