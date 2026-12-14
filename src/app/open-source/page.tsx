import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { contributions } from "@/content/contributions";
import { profile } from "@/content/profile";
import { MotionReveal } from "@/components/home/MotionReveal";

export const metadata: Metadata = {
  title: {
    absolute: "Open Source | Menna Baligh — Backend Developer",
  },
  description:
    "Open-source contributions by Menna Baligh, including merged pull requests to PHP and Laravel ecosystem packages.",
  alternates: {
    canonical: "/open-source",
  },
  openGraph: {
    title: "Open Source | Menna Baligh — Backend Developer",
    description:
      "Open-source contributions by Menna Baligh, including merged pull requests to PHP and Laravel ecosystem packages.",
    type: "website",
  },
};

export default function OpenSourcePage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
      {/* Hero */}
      <MotionReveal>
        <header className="max-w-3xl space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
            OPEN SOURCE
          </p>
          <h1 className="font-heading text-4xl font-semibold leading-[1.1] tracking-tight text-pearl sm:text-5xl lg:text-6xl">
            Contributing to the tools we build with.
          </h1>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            I believe in learning through collaboration, improving existing
            software, and contributing practical solutions to the developer
            community.
          </p>
        </header>
      </MotionReveal>

      {/* Contributions */}
      <section aria-label="Open source contributions" className="mt-16 sm:mt-20">
        <div className="space-y-6">
          {contributions.map((item, index) => (
            <MotionReveal key={item.id} delay={index * 0.06}>
              <article className="border border-graphite/80 bg-charcoal/40 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-graphite/80 pb-5">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                    <span className="text-pearl">{item.repository}</span>
                    <span aria-hidden="true" className="text-graphite">
                      /
                    </span>
                    <span className="text-silver">{item.pullRequest}</span>
                    <span aria-hidden="true" className="text-graphite">
                      /
                    </span>
                    <span className="text-steel">{item.contributionType}</span>
                  </div>

                  <span className="border border-graphite bg-obsidian px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-silver">
                    {item.status}
                  </span>
                </div>

                <p className="mt-6 max-w-3xl text-base leading-relaxed text-muted">
                  {item.description}
                </p>

                <div className="mt-6">
                  <a
                    href={item.url}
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
              </article>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* Closing Section */}
      <MotionReveal delay={0.12}>
        <section className="mt-20 border-t border-graphite/80 pt-16 sm:mt-24">
          <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-4xl">
              Good software gets better when we build together.
            </h2>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2.5 border border-silver bg-pearl px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider text-obsidian transition-colors hover:bg-silver"
            >
              Explore My GitHub
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </section>
      </MotionReveal>
    </main>
  );
}
