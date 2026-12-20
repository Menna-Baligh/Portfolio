"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/content/profile";
import { MOTION_EASE as EASE } from "@/lib/motion";

export function Hero() {
  const prefersReducedMotion = useReducedMotion() === true;

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.65, delay, ease: EASE },
        };

  const jsonLine = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 4 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.35, delay, ease: EASE },
        };

  return (
    <section className="relative mx-auto max-w-6xl overflow-hidden px-6 pb-14 pt-10 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-16">
      {/* Subtle Continuous Ambient Background Light */}
      <div
        aria-hidden="true"
        className="animate-ambient-drift pointer-events-none absolute -top-24 left-1/4 -z-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(197,200,206,0.05)_0%,transparent_70%)]"
      />
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left Column — Typography-Led Editorial Hero */}
        <div className="lg:col-span-7">
          <motion.div
            {...fadeUp(0)}
            className="font-mono text-xs uppercase tracking-[0.16em] text-steel"
          >
            BACKEND DEVELOPER / LARAVEL &amp; PHP
          </motion.div>

          <motion.div
            {...fadeUp(0.08)}
            className="mt-2.5 flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
          >
            <span
              aria-hidden="true"
              className="animate-status-pulse inline-block h-1.5 w-1.5 rounded-full bg-[#10B981]"
            />
            <span>MANSOURA, EGYPT / OPEN TO OPPORTUNITIES</span>
          </motion.div>

          {/* Headline with overflow-hidden bottom-to-top reveal */}
          <div className="mt-5 overflow-hidden">
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: "100%" }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.7, delay: 0.14, ease: EASE }
              }
              className="font-heading font-semibold leading-[1.06] tracking-tight text-pearl"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 4.15rem)" }}
            >
              I build reliable backends for ambitious products.
            </motion.h1>
          </div>

          <motion.p
            {...fadeUp(0.24)}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Backend Developer specializing in Laravel and PHP, building RESTful
            APIs, structured databases, and maintainable backend systems.
          </motion.p>

          <motion.p
            {...fadeUp(0.32)}
            className="mt-2.5 font-mono text-xs tracking-wide text-steel"
          >
            Resilient backends. Structured systems.
          </motion.p>

          {/* Animated Horizontal Divider */}
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.8, delay: 0.38, ease: EASE }
            }
            style={{ transformOrigin: "left" }}
            className="mt-6 h-px w-full bg-graphite/80"
          />

          {/* Primary & Secondary CTAs */}
          <motion.div
            {...fadeUp(0.44)}
            className="mt-6 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/projects"
              className="group inline-flex h-11 items-center gap-2.5 rounded-sm border border-pearl bg-pearl px-5 font-mono text-xs font-medium uppercase tracking-wider text-obsidian transition-colors hover:bg-[#E5E5E5]"
            >
              EXPLORE MY WORK
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5"
                aria-hidden="true"
              />
            </Link>

            <Link
              href="/contact"
              className="inline-flex h-11 items-center border border-steel/60 bg-transparent px-5 font-mono text-xs font-medium uppercase tracking-wider text-pearl transition-colors hover:border-silver hover:bg-charcoal/50"
            >
              LET&apos;S CONNECT
            </Link>

            <a
              href={profile.cv.path}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 px-2 py-2 font-mono text-xs uppercase tracking-wider text-silver transition-colors hover:text-pearl"
            >
              VIEW RESUME
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>
        </div>

        {/* Right Column — Minimal JSON API Profile Panel */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.65, delay: 0.3, ease: EASE }
          }
          className="lg:col-span-5"
        >
          <div
            aria-label="Developer API profile representation"
            className="rounded-sm border border-graphite bg-charcoal/70"
          >
            <div className="flex items-center justify-between border-b border-graphite px-4 py-2.5 font-mono text-xs">
              <span className="text-silver">GET /api/v1/profile</span>
              <span className="inline-flex items-center gap-2 text-muted">
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                />
                200 OK
              </span>
            </div>

            <div className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]">
              <motion.div {...jsonLine(0.36)} className="text-steel">
                {"{"}
              </motion.div>
              <motion.div {...jsonLine(0.41)} className="pl-4">
                <span className="text-silver">&quot;developer&quot;</span>
                <span className="text-steel">: </span>
                <span className="text-pearl">&quot;Menna Baligh&quot;</span>
                <span className="text-steel">,</span>
              </motion.div>
              <motion.div {...jsonLine(0.46)} className="pl-4">
                <span className="text-silver">&quot;role&quot;</span>
                <span className="text-steel">: </span>
                <span className="text-pearl">&quot;Backend Developer&quot;</span>
                <span className="text-steel">,</span>
              </motion.div>
              <motion.div {...jsonLine(0.51)} className="pl-4">
                <span className="text-silver">&quot;stack&quot;</span>
                <span className="text-steel">: [</span>
              </motion.div>
              <motion.div {...jsonLine(0.56)} className="pl-8">
                <span className="text-pearl">&quot;Laravel&quot;</span>
                <span className="text-steel">,</span>
              </motion.div>
              <motion.div {...jsonLine(0.61)} className="pl-8">
                <span className="text-pearl">&quot;PHP&quot;</span>
                <span className="text-steel">,</span>
              </motion.div>
              <motion.div {...jsonLine(0.66)} className="pl-8">
                <span className="text-pearl">&quot;MySQL&quot;</span>
              </motion.div>
              <motion.div {...jsonLine(0.71)} className="pl-4 text-steel">
                {"],"}
              </motion.div>
              <motion.div {...jsonLine(0.76)} className="pl-4">
                <span className="text-silver">&quot;location&quot;</span>
                <span className="text-steel">: </span>
                <span className="text-pearl">&quot;Mansoura, Egypt&quot;</span>
              </motion.div>
              <motion.div {...jsonLine(0.81)} className="text-steel">
                {"}"}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
