"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setHasScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const fadeUp = (delay: number) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6, delay, ease: EASE },
        };

  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-16 sm:pb-20 sm:pt-24 lg:pt-28">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left Column — Typography-Led Editorial Hero */}
        <div className="lg:col-span-7">
          <motion.div
            {...fadeUp(0)}
            className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-steel"
          >
            <span>BACKEND DEVELOPER / LARAVEL &amp; PHP</span>
          </motion.div>

          <motion.div
            {...fadeUp(0.06)}
            className="mt-3 flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
          >
            <span
              aria-hidden="true"
              className="inline-block h-1.5 w-1.5 rounded-full bg-silver"
            />
            <span>MANSOURA, EGYPT / OPEN TO OPPORTUNITIES</span>
          </motion.div>

          {/* Headline with overflow-hidden bottom-to-top reveal */}
          <div className="mt-7 overflow-hidden">
            <motion.h1
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: "100%" }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.7, delay: 0.12, ease: EASE }
              }
              className="font-heading font-semibold leading-[1.06] tracking-tight text-pearl"
              style={{ fontSize: "clamp(2.25rem, 4.6vw, 4.25rem)" }}
            >
              I build reliable backends for ambitious products.
            </motion.h1>
          </div>

          <motion.p
            {...fadeUp(0.22)}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            Backend Developer specializing in Laravel and PHP, building RESTful
            APIs, structured databases, and maintainable backend systems.
          </motion.p>

          <motion.p
            {...fadeUp(0.28)}
            className="mt-3 font-mono text-xs tracking-wide text-steel"
          >
            Resilient backends. Structured systems.
          </motion.p>

          {/* Animated Horizontal Divider */}
          <motion.div
            initial={shouldReduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.8, delay: 0.34, ease: EASE }
            }
            style={{ transformOrigin: "left" }}
            className="mt-8 h-px w-full bg-graphite/80"
          />

          {/* Primary & Secondary CTAs */}
          <motion.div
            {...fadeUp(0.4)}
            className="mt-8 flex flex-wrap items-center gap-4"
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
          initial={
            shouldReduceMotion ? false : { opacity: 0, y: 14 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : { duration: 0.65, delay: 0.28, ease: EASE }
          }
          className="lg:col-span-5"
        >
          <div
            aria-label="Developer API profile representation"
            className="rounded-sm border border-graphite bg-charcoal/70"
          >
            <div className="flex items-center justify-between border-b border-graphite px-4 py-3 font-mono text-xs">
              <span className="text-silver">GET /api/v1/profile</span>
              <span className="text-muted">200 OK</span>
            </div>

            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed sm:text-[13px]">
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

      {/* Scroll Indicator & Editorial Transition */}
      <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-graphite/60 pt-6 sm:mt-20 sm:flex-row sm:items-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
          BACKEND ENGINEERING / API DESIGN / DATABASE ARCHITECTURE
        </p>

        <motion.a
          href="#selected-projects"
          animate={
            shouldReduceMotion
              ? undefined
              : { opacity: hasScrolled ? 0 : 1 }
          }
          transition={{ duration: 0.25 }}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-silver transition-colors hover:text-pearl"
        >
          SCROLL TO EXPLORE
          <ArrowDown className="h-3 w-3 text-silver" aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
