import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";
import { education, trainings } from "@/content/education";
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

const expertiseGroups = [
  {
    number: "01",
    title: "BACKEND DEVELOPMENT",
    items: "PHP · Laravel · RESTful APIs · OOP · MVC · Queues & Jobs · Laravel Reverb",
    span: "sm:col-span-2",
  },
  {
    number: "02",
    title: "DATABASE & DATA MANAGEMENT",
    items: "MySQL · Eloquent ORM · Database Design · Query Optimization",
    span: "sm:col-span-1",
  },
  {
    number: "03",
    title: "FRONTEND BASICS",
    items: "HTML5 · CSS3 · Bootstrap · JavaScript · Blade",
    span: "sm:col-span-1",
  },
  {
    number: "04",
    title: "AUTHENTICATION & SECURITY",
    items: "Sanctum · JWT · Spatie Permissions · RBAC · Google OAuth · OTP",
    span: "sm:col-span-1",
  },
  {
    number: "05",
    title: "THIRD-PARTY INTEGRATIONS",
    items:
      "Paymob · Stripe · PayPal · Firebase · Brevo · Vonage · Azure Blob Storage · Gemini API · Groq API",
    span: "sm:col-span-2",
  },
  {
    number: "06",
    title: "TESTING & API DOCUMENTATION",
    items: "Pest · Unit Testing · Feature Testing · Postman · Scribe · Scalar · Swagger",
    span: "sm:col-span-1",
  },
  {
    number: "07",
    title: "DEVOPS & DEVELOPMENT TOOLS",
    items: "Git · GitHub · VS Code · Railway · cPanel · GitHub Actions",
    span: "sm:col-span-1",
  },
  {
    number: "08",
    title: "SYSTEM ARCHITECTURE",
    items: "Multi-tenancy · Services · Modular Design",
    span: "sm:col-span-1",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      {/* A. Page Header */}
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

      {/* B. Introduction */}
      <MotionReveal delay={0.06}>
        <section className="mt-16 border-t border-graphite/80 pt-14 sm:mt-20">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel lg:sticky lg:top-28">
                Introduction
              </h2>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
                I am a Backend Developer with hands-on experience building web
                applications and RESTful APIs using Laravel, PHP, and MySQL.
                With a strong foundation in computer science and a fourth-place
                graduation ranking, I focus on designing reliable backend
                systems, well-structured databases, and maintainable solutions
                to complex requirements.
              </p>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* C. Technical Expertise — Asymmetric Editorial Grid */}
      <MotionReveal delay={0.08}>
        <section className="mt-16 border-t border-graphite/80 pt-14 sm:mt-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel lg:sticky lg:top-28">
                Technical Expertise
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {expertiseGroups.map((group) => (
                <div
                  key={group.number}
                  className={`${group.span} border border-graphite/80 bg-charcoal/30 p-6 transition-colors duration-200 hover:border-steel/80 hover:bg-charcoal/50`}
                >
                  <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-steel">
                    <span>{group.number}</span>
                    <span aria-hidden="true" className="text-graphite">
                      —
                    </span>
                    <span className="text-silver">{group.title}</span>
                  </div>
                  <p className="mt-4 font-mono text-xs leading-relaxed text-muted">
                    {group.items}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* D. Education */}
      <MotionReveal delay={0.1}>
        <section className="mt-16 border-t border-graphite/80 pt-14 sm:mt-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel lg:sticky lg:top-28">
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
                  <p className="mt-3 font-mono text-xs text-silver">
                    Grade: {entry.grade}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-graphite/80 pt-4 text-sm text-muted">
                    {entry.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-1 shrink-0 bg-silver"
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

      {/* E. Certifications & Training */}
      <MotionReveal delay={0.12}>
        <section className="mt-16 border-t border-graphite/80 pt-14 sm:mt-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel lg:sticky lg:top-28">
                Certifications &amp; Training
              </h2>
            </div>
            <div className="divide-y divide-graphite/80 border-y border-graphite/80 lg:col-span-8">
              {trainings.map((training, index) => (
                <div
                  key={training.title}
                  className="group flex flex-col justify-between gap-2 py-5 transition-transform duration-200 hover:translate-x-1 sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="font-heading text-base font-medium text-pearl">
                      <span className="mr-3 font-mono text-xs text-steel">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {training.title}
                    </h3>
                    <p className="mt-1 pl-7 text-sm text-muted">
                      {training.organization}
                      {training.details ? ` | ${training.details}` : ""}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* F. Languages */}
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

      {/* G. CV Access (Unlinked until CV PDF is provided in public/) */}
      <MotionReveal delay={0.15}>
        <section className="mt-16 border-t border-graphite/80 pt-14 sm:mt-20">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Curriculum Vitae
              </h2>
            </div>
            <div className="lg:col-span-8">
              <div className="flex flex-wrap gap-4">
                <a
                  href="/cv/MennaBaligh.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 border border-silver bg-pearl px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-obsidian transition-colors hover:bg-silver"
                >
                  VIEW CV
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="/cv/MennaBaligh.pdf"
                  download="MennaBaligh.pdf"
                  className="group inline-flex items-center gap-2 border border-steel/60 bg-transparent px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-pearl transition-colors hover:border-silver hover:bg-charcoal/50"
                >
                  DOWNLOAD PDF
                  <ArrowDown
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* H. Final CTA */}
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
