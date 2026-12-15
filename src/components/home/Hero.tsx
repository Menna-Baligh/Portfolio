"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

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
              className="animate-status-pulse inline-block h-1.5 w-1.5 rounded-full bg-silver"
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
            className="relative overflow-hidden rounded-sm border border-graphite bg-charcoal/70"
          >
            {/* Subtle Continuous Scan Line */}
            <div
              aria-hidden="true"
              className="animate-panel-scan pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-silver/25 to-transparent"
            />
            <div className="flex items-center justify-between border-b border-graphite px-4 py-2.5 font-mono text-xs">
              <span className="text-silver">GET /api/v1/profile</span>
              <span className="text-muted">200 OK</span>
            </div>

            <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]">
              <code>
                <span className="text-steel">{"{\n"}</span>
                <span className="text-silver">{"  \"developer\""}</span>
                <span className="text-steel">{": "}</span>
                <span className="text-pearl">{"\"Menna Baligh\""}</span>
                <span className="text-steel">{",\n"}</span>
                <span className="text-silver">{"  \"role\""}</span>
                <span className="text-steel">{": "}</span>
                <span className="text-pearl">{"\"Backend Developer\""}</span>
                <span className="text-steel">{",\n"}</span>
                <span className="text-silver">{"  \"stack\""}</span>
                <span className="text-steel">{": [\n"}</span>
                <span className="text-pearl">{"    \"Laravel\""}</span>
                <span className="text-steel">{",\n"}</span>
                <span className="text-pearl">{"    \"PHP\""}</span>
                <span className="text-steel">{",\n"}</span>
                <span className="text-pearl">{"    \"MySQL\""}</span>
                <span className="text-steel">{"\n  ],\n"}</span>
                <span className="text-silver">{"  \"location\""}</span>
                <span className="text-steel">{": "}</span>
                <span className="text-pearl">{"\"Mansoura, Egypt\""}</span>
                <span className="text-steel">{"\n}"}</span>
              </code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
