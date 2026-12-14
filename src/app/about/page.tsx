import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { profile } from "@/content/profile";
import { skillCategories } from "@/content/skills";
import { education, trainings } from "@/content/education";
import { achievements } from "@/content/achievements";
import { MotionReveal } from "@/components/home/MotionReveal";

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

const unverifiedSkills = new Set(["Stripe", "CI/CD"]);

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      {/* Hero */}
      <MotionReveal>
        <header className="max-w-3xl space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
            ABOUT ME
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-pearl sm:text-5xl lg:text-6xl">
            Behind the systems I build.
          </h1>
          <p className="text-base leading-relaxed text-silver sm:text-lg">
            {profile.aboutSummary}
          </p>
        </header>
      </MotionReveal>

      {/* Professional Introduction */}
      <MotionReveal delay={0.06}>
        <section className="mt-16 border-t border-graphite/80 pt-14 sm:mt-20">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Introduction
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {profile.aboutBio}
              </p>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Technical Expertise */}
      <MotionReveal delay={0.08}>
        <section className="mt-16 border-t border-graphite/80 pt-14 sm:mt-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Technical Expertise
              </h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              {skillCategories.map((category) => {
                const verifiedItems = category.items.filter(
                  (item) => !unverifiedSkills.has(item)
                );

                return (
                  <div
                    key={category.id}
                    className="border border-graphite/80 bg-charcoal/30 p-6"
                  >
                    <h3 className="font-mono text-xs uppercase tracking-wider text-silver">
                      {category.title}
                    </h3>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {verifiedItems.map((item) => (
                        <li
                          key={item}
                          className="border border-graphite bg-obsidian/70 px-2.5 py-1 font-mono text-xs text-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Education */}
      <MotionReveal delay={0.1}>
        <section className="mt-16 border-t border-graphite/80 pt-14 sm:mt-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Education
              </h2>
            </div>
            <div className="space-y-8 lg:col-span-8">
              {education.map((entry) => (
                <div
                  key={entry.degree}
                  className="border border-graphite/80 bg-charcoal/30 p-6 sm:p-8"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-heading text-xl font-medium text-pearl">
                      {entry.degree}
                    </h3>
                    <span className="font-mono text-xs text-steel">
                      {entry.period}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-silver">
                    {entry.institution}
                  </p>
                  <p className="mt-3 font-mono text-xs text-muted">
                    Grade: {entry.grade}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-graphite/80 pt-4 text-sm text-muted">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-silver"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Certifications & Training */}
      <MotionReveal delay={0.12}>
        <section className="mt-16 border-t border-graphite/80 pt-14 sm:mt-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                CERTIFICATIONS &amp; TRAINING
              </h2>
            </div>
            <div className="divide-y divide-graphite/80 border-y border-graphite/80 lg:col-span-8">
              {trainings.map((training) => (
                <div
                  key={training.title}
                  className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-heading text-base font-medium text-pearl">
                      {training.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted">
                      {training.organization}
                    </p>
                  </div>
                  {training.details && (
                    <span className="font-mono text-xs text-steel">
                      {training.details}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Languages */}
      <MotionReveal delay={0.14}>
        <section className="mt-16 border-t border-graphite/80 pt-14 sm:mt-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Languages
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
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
          </div>
        </section>
      </MotionReveal>

      {/* Achievements — intentionally omitted when empty */}
      {achievements.length > 0 && (
        <section className="mt-16 border-t border-graphite/80 pt-14 sm:mt-20">
          <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
            Achievements
          </h2>
        </section>
      )}

      {/* Closing CTA */}
      <MotionReveal delay={0.16}>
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
              Get in Touch
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </section>
      </MotionReveal>
    </main>
  );
}
