import type { Metadata } from "next";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { profile } from "@/content/profile";
import { MotionReveal } from "@/components/home/MotionReveal";

export const metadata: Metadata = {
  title: {
    absolute: "Contact | Menna Baligh — Backend Developer",
  },
  description:
    "Contact Menna Baligh Hamdy for Backend Developer opportunities, collaborations, and software engineering projects.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | Menna Baligh — Backend Developer",
    description:
      "Contact Menna Baligh Hamdy for Backend Developer opportunities, collaborations, and software engineering projects.",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      {/* Hero */}
      <MotionReveal>
        <header className="max-w-3xl space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
            GET IN TOUCH
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-pearl sm:text-5xl lg:text-6xl">
            Have something worth building?
          </h1>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            I&apos;m open to opportunities, collaborations, and meaningful
            projects. Let&apos;s start a conversation.
          </p>
        </header>
      </MotionReveal>

      {/* Contact Information & Direct Actions */}
      <MotionReveal delay={0.08}>
        <section
          aria-label="Contact details"
          className="mt-16 grid gap-10 border-t border-graphite/80 pt-14 sm:mt-20 lg:grid-cols-12"
        >
          <div className="divide-y divide-graphite/80 border-y border-graphite/80 lg:col-span-7">
            <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
              <span className="font-mono text-xs uppercase tracking-wider text-steel">
                Email
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="font-mono text-sm text-pearl transition-colors hover:text-silver break-all"
              >
                {profile.email}
              </a>
            </div>

            <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
              <span className="font-mono text-xs uppercase tracking-wider text-steel">
                Phone
              </span>
              <a
                href={profile.phoneHref}
                className="font-mono text-sm text-pearl transition-colors hover:text-silver"
              >
                {profile.phone}
              </a>
            </div>

            <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
              <span className="font-mono text-xs uppercase tracking-wider text-steel">
                Location
              </span>
              <span className="font-mono text-sm text-silver">
                {profile.location}
              </span>
            </div>

            <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
              <span className="font-mono text-xs uppercase tracking-wider text-steel">
                GitHub
              </span>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Menna Baligh on GitHub (opens in a new tab)"
                className="group inline-flex items-center gap-1.5 font-mono text-sm text-pearl transition-colors hover:text-silver"
              >
                github.com/Menna-Baligh
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-steel transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pearl"
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
              <span className="font-mono text-xs uppercase tracking-wider text-steel">
                LinkedIn
              </span>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Menna Baligh on LinkedIn (opens in a new tab)"
                className="group inline-flex items-center gap-1.5 font-mono text-sm text-pearl transition-colors hover:text-silver"
              >
                LinkedIn Profile
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-steel transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pearl"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Availability & Work Preferences */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-graphite/80 bg-charcoal/30 p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Availability
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.availability.map((item) => (
                  <li
                    key={item}
                    className="border border-graphite bg-obsidian/70 px-3 py-1.5 font-mono text-xs text-silver"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-graphite/80 bg-charcoal/30 p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                Work Preferences
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.workPreferences.map((pref) => (
                  <li
                    key={pref}
                    className="border border-graphite bg-obsidian/70 px-3 py-1.5 font-mono text-xs text-silver"
                  >
                    {pref}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 border border-silver bg-pearl px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-obsidian transition-colors hover:bg-silver"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                Send an Email
              </a>
              <a
                href={profile.phoneHref}
                className="inline-flex items-center gap-2 border border-graphite bg-charcoal/70 px-5 py-3 font-mono text-xs font-medium uppercase tracking-wider text-pearl transition-colors hover:border-steel hover:bg-graphite/60"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call
              </a>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* Final Contact CTA */}
      <MotionReveal delay={0.14}>
        <section className="mt-20 border-t border-graphite/80 pt-16 sm:mt-24">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-4xl">
            Let&apos;s make something meaningful.
          </h2>
        </section>
      </MotionReveal>
    </main>
  );
}
