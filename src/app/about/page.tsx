import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { education, trainings } from "@/content/education";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { CvPreviewPanel } from "@/components/about/CvPreviewPanel";
import { CapabilityMap } from "@/components/about/CapabilityMap";

export const metadata: Metadata = {
  title: {
    absolute: "About | Menna Baligh — Backend Developer",
  },
  description: profile.aboutBio,
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | Menna Baligh — Backend Developer",
    description: profile.aboutBio,
    type: "profile",
  },
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      {/* 1. Hero — Technical Blueprint */}
      <section className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <MotionReveal className="space-y-6 lg:col-span-6">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
            ABOUT ME / BACKEND ENGINEERING
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-pearl sm:text-5xl lg:text-6xl">
            The Engineer Behind the Systems.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m a Backend Developer focused on building reliable,
            maintainable, and well-structured backend systems.
          </p>
          <p className="border-t border-graphite/80 pt-5 font-mono text-xs uppercase tracking-[0.16em] text-silver">
            LARAVEL / PHP / MYSQL / API ENGINEERING
          </p>
        </MotionReveal>

        <div className="lg:col-span-6">
          <CvPreviewPanel />
        </div>
      </section>

      {/* 2. Introduction — Editorial Content */}
      <MotionReveal delay={0.06}>
        <section className="mt-20 border-t border-graphite/80 pt-16 sm:mt-24">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
            01 — INTRODUCTION
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <h2 className="font-heading text-2xl font-semibold leading-snug tracking-tight text-pearl sm:text-3xl lg:col-span-6">
              I turn complex requirements into structured backend solutions.
            </h2>
            <p className="text-base leading-relaxed text-muted sm:text-lg lg:col-span-6">
              I am a Backend Developer with hands-on experience building web
              applications and RESTful APIs using Laravel, PHP, and MySQL. With
              a strong foundation in computer science and a fourth-place
              graduation ranking, I focus on designing reliable backend systems,
              well-structured databases, and maintainable solutions to complex
              requirements.
            </p>
          </div>
        </section>
      </MotionReveal>

      {/* 3. Technical Expertise — Technical Capability Map */}
      <section className="mt-20 border-t border-graphite/80 pt-16 sm:mt-24">
        <MotionReveal>
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
              02 — TECHNICAL EXPERTISE
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-4xl">
              The tools and principles behind my work.
            </h2>
            <p className="text-base leading-relaxed text-muted">
              A closer look at the technologies, engineering practices, and
              tools I use to build backend systems.
            </p>
          </div>
        </MotionReveal>

        <div className="mt-10">
          <CapabilityMap />
        </div>
      </section>

      {/* 4. Education — Academic Profile */}
      <MotionReveal delay={0.08}>
        <section className="mt-20 border-t border-graphite/80 pt-16 sm:mt-24">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
            03 — EDUCATION
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-4xl">
            A foundation in computer science.
          </h2>

          <div className="mt-10 space-y-8">
            {education.map((entry) => (
              <div
                key={entry.degree}
                className="border border-graphite/80 bg-charcoal/30 p-6 sm:p-8"
              >
                <div className="flex flex-col justify-between gap-2 border-b border-graphite/80 pb-5 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="font-heading text-xl font-medium text-pearl sm:text-2xl">
                      {entry.degree}
                    </h3>
                    <p className="mt-1 text-sm text-silver">
                      {entry.institution}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-steel">
                    {entry.period}
                  </span>
                </div>

                <div className="mt-5 grid gap-6 sm:grid-cols-12">
                  <div className="sm:col-span-4">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-steel">
                      Academic Grade
                    </p>
                    <p className="mt-1 font-heading text-lg font-medium text-pearl">
                      {entry.grade}
                    </p>
                  </div>
                  <ul className="space-y-2 text-sm text-muted sm:col-span-8">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-[#10B981]"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      </MotionReveal>

      {/* 5. Certifications & Training */}
      <MotionReveal delay={0.1}>
        <section className="mt-20 border-t border-graphite/80 pt-16 sm:mt-24">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
            04 — CERTIFICATIONS &amp; TRAINING
          </p>
          <h2 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-4xl">
            Continuous learning. Practical experience.
          </h2>

          <div className="mt-10 divide-y divide-graphite/80 border-y border-graphite/80">
            {trainings.map((training, index) => (
              <div
                key={training.title}
                className="group flex flex-col justify-between gap-2 py-5 transition-transform duration-200 hover:translate-x-1 sm:flex-row sm:items-center"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-steel">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-heading text-base font-medium text-pearl sm:text-lg">
                    {training.title}
                  </h3>
                </div>
                <p className="pl-8 font-mono text-xs text-muted sm:pl-0">
                  {training.organization}
                  {training.details ? ` | ${training.details}` : ""}
                </p>
              </div>
            ))}
          </div>
        </section>
      </MotionReveal>

      {/* 6. Additional Information — Languages */}
      <MotionReveal delay={0.12}>
        <section className="mt-20 border-t border-graphite/80 pt-16 sm:mt-24">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
            05 — LANGUAGES
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {profile.languages.map((lang) => (
              <div
                key={lang.language}
                className="flex items-center justify-between border border-graphite/80 bg-charcoal/30 px-5 py-4"
              >
                <span className="font-heading text-base font-medium text-pearl">
                  {lang.language}
                </span>
                <span className="font-mono text-xs text-steel">
                  {lang.proficiency}
                </span>
              </div>
            ))}
          </div>
        </section>
      </MotionReveal>

      {/* 7. Final CTA — Contact */}
      <MotionReveal delay={0.14}>
        <section className="mt-20 border-t border-graphite/80 pt-16 sm:mt-24">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <h2 className="font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-4xl">
                Let&apos;s build something reliable.
              </h2>
              <p className="max-w-lg text-base text-muted">
                Have an idea, a project, or an opportunity in mind? I&apos;d
                love to hear about it.
              </p>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 border border-silver bg-pearl px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-obsidian transition-colors hover:bg-silver"
            >
              GET IN TOUCH
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </MotionReveal>
    </main>
  );
}
