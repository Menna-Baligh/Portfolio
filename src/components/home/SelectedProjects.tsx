"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { featuredProjects } from "@/content/projects";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { MOTION_EASE as EASE } from "@/lib/motion";

export function SelectedProjects() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion() === true;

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

      {/* 3D Filing Cabinet */}
      <div
        className="mt-12 rounded-sm border border-graphite bg-obsidian/90 p-2 sm:p-3 [perspective:1200px]"
        onMouseLeave={() => setActiveSlug(null)}
      >
        <div className="space-y-2">
          {featuredProjects.map((project) => {
            const isOpen = activeSlug === project.slug;
            const previewStack = project.stack?.slice(0, 4) ?? [];

            return (
              <motion.div
                key={project.slug}
                onMouseEnter={() => setActiveSlug(project.slug)}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : isOpen
                      ? {
                          z: 24,
                          x: 8,
                          rotateY: -1.5,
                        }
                      : {
                          z: 0,
                          x: 0,
                          rotateY: 0,
                        }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.35, ease: EASE }
                }
                style={{ transformStyle: "preserve-3d" }}
                className={`relative border transition-colors duration-200 ${
                  isOpen
                    ? "z-10 border-silver/50 bg-charcoal shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)]"
                    : "border-graphite/90 bg-charcoal/55 hover:border-steel/70"
                }`}
              >
                {/* Subtle 3D Left Edge */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-y-0 left-0 w-1 transition-colors duration-200 ${
                    isOpen ? "bg-silver/70" : "bg-graphite/60"
                  }`}
                />

                {/* Drawer Front / Toggle */}
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`drawer-panel-${project.slug}`}
                  onClick={() =>
                    setActiveSlug((prev) =>
                      prev === project.slug ? null : project.slug
                    )
                  }
                  onFocus={() => setActiveSlug(project.slug)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-7 sm:py-6"
                >
                  <div className="flex min-w-0 items-center gap-4 sm:gap-6">
                    <span className="font-mono text-xs text-steel">
                      {project.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="truncate font-heading text-lg font-medium tracking-tight text-pearl sm:text-xl">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 truncate font-mono text-[11px] text-steel">
                        {project.category}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-4">
                    <span className="hidden font-mono text-xs text-muted sm:inline">
                      {project.type}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-sm border transition-colors ${
                        isOpen
                          ? "border-silver/60 bg-graphite text-pearl"
                          : "border-graphite bg-obsidian/60 text-steel"
                      }`}
                    >
                      <ChevronRight
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          isOpen ? "rotate-90" : ""
                        }`}
                      />
                    </span>
                  </div>
                </button>

                {/* Drawer Interior (Revealed on Open) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`drawer-panel-${project.slug}`}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: "auto" }}
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0, height: 0 }
                      }
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.25, ease: EASE }
                      }
                      className="overflow-hidden border-t border-graphite/80 bg-obsidian/60"
                    >
                      <div className="px-5 py-5 sm:px-7 sm:py-6">
                        <p className="max-w-3xl text-sm leading-relaxed text-silver">
                          {project.summary}
                        </p>

                        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                          {previewStack.length > 0 && (
                            <div className="flex flex-wrap gap-1.5">
                              {previewStack.map((tech) => (
                                <span
                                  key={tech}
                                  className="border border-graphite bg-charcoal px-2.5 py-1 font-mono text-[11px] text-silver"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          )}

                          <Link
                            href={`/projects/${project.slug}`}
                            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-pearl transition-colors hover:text-silver"
                          >
                            View Case Study
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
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
