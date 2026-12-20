import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProjectBySlug, projects } from "@/content/projects";
import { MotionReveal } from "@/components/motion/MotionReveal";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ${project.category}`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Menna Baligh`,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const previousProject =
    currentIndex > 0 ? projects[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : undefined;

  const showStack =
    !project.needsVerification && project.stack && project.stack.length > 0;
  const showFeatures =
    !project.needsVerification &&
    project.features &&
    project.features.length > 0;
  const showRole = Boolean(project.role || project.collaborationNote);
  const showRepo = Boolean(project.repoUrl && !project.isClientProject);

  return (
    <main className="mx-auto max-w-4xl px-6 py-20 sm:py-28">
      <MotionReveal>
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-steel transition-colors hover:text-pearl"
        >
          <ArrowLeft
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1 group-focus-visible:-translate-x-1"
            aria-hidden="true"
          />
          Back to All Projects
        </Link>
      </MotionReveal>

      {/* Section 1 — Project Header */}
      <MotionReveal delay={0.04}>
        <header className="mt-10 space-y-5 border-b border-graphite/80 pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-steel">
            <span>Project {project.number}</span>
            <span aria-hidden="true" className="text-graphite">
              /
            </span>
            <span>{project.category}</span>
            <span aria-hidden="true" className="text-graphite">
              /
            </span>
            <span>{project.type}</span>
            {project.isClientProject && (
              <>
                <span aria-hidden="true" className="text-graphite">
                  /
                </span>
                <span className="text-silver">Private Client</span>
              </>
            )}
          </div>

          <h1 className="font-heading text-4xl font-semibold tracking-tight text-pearl sm:text-5xl">
            {project.title}
          </h1>
          <p className="text-lg leading-relaxed text-muted">
            {project.subtitle}
          </p>

          {showStack && project.stack && (
            <div className="flex flex-wrap gap-2 pt-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="border border-graphite bg-charcoal/70 px-2.5 py-1 font-mono text-xs text-silver"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {showRepo && project.repoUrl && (
            <div className="pt-2">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-silver transition-colors hover:text-pearl"
              >
                View Repository on GitHub
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          )}
        </header>
      </MotionReveal>

      <div className="mt-12 space-y-12">
        {/* Section 2 — Overview */}
        <MotionReveal delay={0.06}>
          <section className="space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
              Overview
            </h2>
            <p className="text-base leading-relaxed text-silver">
              {project.summary}
            </p>
            {project.positioning && (
              <p className="border-l border-silver/60 pl-4 font-heading text-base italic text-pearl">
                &ldquo;{project.positioning}&rdquo;
              </p>
            )}
          </section>
        </MotionReveal>

        {/* Section 3 — Problem / Challenge */}
        {project.problem && (
          <MotionReveal delay={0.08}>
            <section className="space-y-3 border-t border-graphite/80 pt-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                The Problem / Challenge
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {project.problem}
              </p>
            </section>
          </MotionReveal>
        )}

        {/* Section 4 — My Role */}
        {showRole && (
          <MotionReveal delay={0.09}>
            <section className="space-y-3 border-t border-graphite/80 pt-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                {project.role ? "My Role" : "Collaboration"}
              </h2>
              {project.role && (
                <p className="text-base font-medium text-pearl">
                  {project.role}
                </p>
              )}
              {project.collaborationNote && (
                <p className="text-base leading-relaxed text-muted">
                  {project.collaborationNote}
                </p>
              )}
            </section>
          </MotionReveal>
        )}

        {/* Section 5 — Engineering Approach */}
        {project.approach && project.approach.length > 0 && (
          <MotionReveal delay={0.1}>
            <section className="space-y-4 border-t border-graphite/80 pt-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Engineering Approach
              </h2>
              <ul className="space-y-3 text-base leading-relaxed text-silver">
                {project.approach.map((step) => (
                  <li key={step} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-silver"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>
          </MotionReveal>
        )}

        {/* Section 6 — Key Features */}
        {showFeatures && project.features && (
          <MotionReveal delay={0.11}>
            <section className="space-y-4 border-t border-graphite/80 pt-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Key Features
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2 text-base leading-relaxed text-silver">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 border border-graphite/80 bg-charcoal/30 px-4 py-3 text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1 w-1 shrink-0 rounded-full bg-silver"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          </MotionReveal>
        )}

        {/* Section 7 — Technical Architecture */}
        {project.architecture && (
          <MotionReveal delay={0.11}>
            <section className="space-y-3 border-t border-graphite/80 pt-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Technical Architecture
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {project.architecture}
              </p>
            </section>
          </MotionReveal>
        )}

        {/* Section 8 — Technology Stack */}
        {showStack && project.stack && (
          <MotionReveal delay={0.12}>
            <section className="space-y-4 border-t border-graphite/80 pt-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Technology Stack
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-graphite bg-charcoal/50 px-3 py-1.5 font-mono text-xs text-silver"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </MotionReveal>
        )}

        {/* Section 9 — Project Links */}
        {showRepo && project.repoUrl && (
          <MotionReveal delay={0.12}>
            <section className="space-y-4 border-t border-graphite/80 pt-10">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Project Links
              </h2>
              <div>
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border border-graphite bg-charcoal/70 px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-pearl transition-colors hover:border-steel hover:bg-graphite/60"
                >
                  GitHub Repository
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </section>
          </MotionReveal>
        )}
      </div>

      {/* Section 10 — Previous / Next Project Navigation */}
      <nav
        aria-label="Project pagination"
        className="mt-20 grid gap-6 border-t border-graphite/80 pt-10 sm:grid-cols-2"
      >
        <div>
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="group inline-flex flex-col gap-1.5"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-steel transition-colors group-hover:text-silver">
                <ArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1 group-focus-visible:-translate-x-1"
                  aria-hidden="true"
                />
                Previous Project
              </span>
              <span className="font-heading text-lg font-medium text-pearl transition-colors group-hover:text-silver">
                {previousProject.title}
              </span>
            </Link>
          ) : (
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-steel transition-colors hover:text-pearl"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1 group-focus-visible:-translate-x-1"
                aria-hidden="true"
              />
              All Projects
            </Link>
          )}
        </div>

        <div className="sm:text-right">
          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group inline-flex flex-col gap-1.5 sm:items-end"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-steel transition-colors group-hover:text-silver">
                Next Project
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1"
                  aria-hidden="true"
                />
              </span>
              <span className="font-heading text-lg font-medium text-pearl transition-colors group-hover:text-silver">
                {nextProject.title}
              </span>
            </Link>
          ) : (
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-steel transition-colors hover:text-pearl"
            >
              Back to All Projects
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 group-focus-visible:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          )}
        </div>
      </nav>
    </main>
  );
}
