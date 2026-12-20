import type { Metadata } from "next";
import { ArrowUpRight, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { profile } from "@/content/profile";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { ContactCopyButton } from "@/components/contact/ContactCopyButton";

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
      {/* A. Header */}
      <MotionReveal>
        <header className="max-w-3xl space-y-5 border-b border-graphite/80 pb-12">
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

      {/* B. Main Contact Layout */}
      <MotionReveal delay={0.08}>
        <section
          aria-label="Contact details and actions"
          className="mt-14 grid gap-12 lg:grid-cols-12"
        >
          {/* Left Column — Editorial Contact Information */}
          <div className="divide-y divide-graphite/80 border-b border-graphite/80 lg:col-span-7">
            <div className="flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-center">
              <span className="font-mono text-xs uppercase tracking-wider text-steel">
                EMAIL
              </span>
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all font-mono text-sm text-pearl transition-colors hover:text-silver"
                >
                  {profile.email}
                </a>
                <ContactCopyButton value={profile.email} label="email address" />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-3 py-6 sm:flex-row sm:items-center">
              <span className="font-mono text-xs uppercase tracking-wider text-steel">
                PHONE
              </span>
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <a
                  href={profile.phoneHref}
                  className="font-mono text-sm text-pearl transition-colors hover:text-silver"
                >
                  {profile.phone}
                </a>
                <ContactCopyButton value={profile.phone} label="phone number" />
              </div>
            </div>

            <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
              <span className="font-mono text-xs uppercase tracking-wider text-steel">
                LOCATION
              </span>
              <span className="font-mono text-sm text-silver">
                {profile.location}
              </span>
            </div>

            <div className="flex flex-col justify-between gap-2 py-6 sm:flex-row sm:items-center">
              <span className="font-mono text-xs uppercase tracking-wider text-steel">
                GITHUB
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
                LINKEDIN
              </span>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Menna Baligh on LinkedIn (opens in a new tab)"
                className="group inline-flex items-center gap-1.5 break-all font-mono text-sm text-pearl transition-colors hover:text-silver"
              >
                linkedin.com/in/menna-baligh-29643b348
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-steel transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-pearl"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column — Availability, Work Preferences & Actions */}
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-graphite/80 bg-charcoal/30 p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                AVAILABILITY
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.availability.map((item) => (
                  <li
                    key={item}
                    className="border border-graphite bg-obsidian/70 px-3 py-1.5 font-mono text-xs text-silver transition-colors hover:border-steel"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-graphite/80 bg-charcoal/30 p-6">
              <h2 className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
                WORK PREFERENCES
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.workPreferences.map((pref) => (
                  <li
                    key={pref}
                    className="border border-graphite bg-obsidian/70 px-3 py-1.5 font-mono text-xs text-silver transition-colors hover:border-steel"
                  >
                    {pref}
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Area */}
            <div className="space-y-3 pt-2">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-12 w-full items-center justify-center gap-2 border border-pearl bg-pearl px-5 font-mono text-xs font-medium uppercase tracking-wider text-obsidian transition-colors hover:bg-silver"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                SEND AN EMAIL
              </a>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <a
                  href={profile.phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-2 border border-graphite bg-charcoal/60 px-4 font-mono text-xs font-medium uppercase tracking-wider text-pearl transition-colors hover:border-steel hover:bg-graphite/60"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  CALL
                </a>

                <a
                  href={profile.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 border border-graphite bg-charcoal/60 px-4 font-mono text-xs font-medium uppercase tracking-wider text-pearl transition-colors hover:border-[#10B981]/60 hover:text-[#10B981] focus-visible:border-[#10B981]/60 focus-visible:text-[#10B981]"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WHATSAPP
                </a>

                <a
                  href={profile.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 border border-graphite bg-charcoal/60 px-4 font-mono text-xs font-medium uppercase tracking-wider text-pearl transition-colors hover:border-[#38BDF8]/60 hover:text-[#38BDF8] focus-visible:border-[#38BDF8]/60 focus-visible:text-[#38BDF8]"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  TELEGRAM
                </a>
              </div>
            </div>
          </div>
        </section>
      </MotionReveal>

      {/* E. Contact Closing Tagline */}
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
