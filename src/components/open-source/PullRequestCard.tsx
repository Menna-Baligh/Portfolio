"use client";

import { ArrowUpRight, GitMerge } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import type { OpenSourceContribution } from "@/content/contributions";
import { MOTION_EASE as EASE } from "@/lib/motion";

interface PullRequestCardProps {
  contribution: OpenSourceContribution;
  variant?: "compact" | "expanded";
}

export function PullRequestCard({
  contribution,
  variant = "compact",
}: PullRequestCardProps) {
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.5, ease: EASE }
      }
      className={`group border border-graphite/80 bg-charcoal/40 transition-colors duration-200 hover:border-steel/80 hover:bg-charcoal/60 ${
        variant === "expanded" ? "p-7 sm:p-9" : "p-6 sm:p-8"
      }`}
    >
      {/* Top Metadata Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs">
          <span className="text-pearl">{contribution.repository}</span>
          <span aria-hidden="true" className="text-graphite">
            /
          </span>
          <span className="text-silver">{contribution.pullRequest}</span>
          <span aria-hidden="true" className="text-graphite">
            /
          </span>
          <span className="text-steel">{contribution.contributionType}</span>
        </div>

        <span className="inline-flex w-fit items-center gap-1.5 border border-[#A855F7]/30 bg-[#A855F7]/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#C084FC] transition-colors duration-200 group-hover:border-[#A855F7]/50 group-hover:bg-[#A855F7]/15">
          <GitMerge className="h-3 w-3" aria-hidden="true" />
          {contribution.status}
        </span>
      </div>

      {/* Animated Thin Divider */}
      <motion.div
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.65, delay: 0.1, ease: EASE }
        }
        style={{ transformOrigin: "left" }}
        className="my-5 h-px w-full bg-graphite/80"
      />

      {/* Description */}
      <p
        className={`max-w-3xl leading-relaxed text-muted ${
          variant === "expanded" ? "text-base" : "text-sm sm:text-base"
        }`}
      >
        {contribution.description}
      </p>

      {/* External GitHub Link */}
      <div className="mt-6">
        <a
          href={contribution.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-silver transition-colors hover:text-pearl"
        >
          VIEW PULL REQUEST ON GITHUB
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </motion.article>
  );
}
