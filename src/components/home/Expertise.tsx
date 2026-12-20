"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { capabilities } from "@/content/skills";
import { MotionReveal } from "@/components/motion/MotionReveal";
import { MOTION_EASE as EASE } from "@/lib/motion";

export function Expertise() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion() === true;

  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const isManualLockRef = useRef(false);
  const lockTimerRef = useRef<number | null>(null);

  const activeIndex = hoveredIndex ?? selectedIndex;
  const activeCapability = capabilities[activeIndex] ?? capabilities[0];
  const progressRatio =
    capabilities.length > 1 ? activeIndex / (capabilities.length - 1) : 0;

  useEffect(() => {
    const elements = itemRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (isManualLockRef.current) {
          return;
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top) -
              Math.abs(b.boundingClientRect.top)
          );

        if (visible.length > 0) {
          const idx = Number(
            visible[0].target.getAttribute("data-index") ?? -1
          );
          if (idx >= 0 && idx < capabilities.length) {
            setSelectedIndex(idx);
          }
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.1,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelect = (index: number) => {
    isManualLockRef.current = true;
    if (lockTimerRef.current !== null) {
      window.clearTimeout(lockTimerRef.current);
    }
    lockTimerRef.current = window.setTimeout(() => {
      isManualLockRef.current = false;
    }, 1000);
    setSelectedIndex(index);
    setHoveredIndex(null);
  };

  return (
    <section
      id="expertise"
      className="mx-auto max-w-6xl border-t border-graphite/80 px-6 py-20 sm:py-28"
    >
      <MotionReveal>
        <div className="space-y-3">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-steel">
            <span>02</span>
            <span aria-hidden="true" className="text-graphite">
              —
            </span>
            <span>WHAT I DO</span>
          </div>
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-pearl sm:text-4xl">
            Engineering with purpose.
          </h2>
        </div>
      </MotionReveal>

      <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
        {/* Left Column — Vertical Interactive Timeline */}
        <div
          className="relative md:col-span-5"
          onMouseLeave={() => setHoveredIndex(null)}
        >
          {/* Inactive Vertical Track */}
          <div
            aria-hidden="true"
            className="absolute bottom-5 left-[11px] top-5 w-px bg-graphite/80"
          />

          {/* Active Emerald Progress Line (GPU-composited scaleY) */}
          <motion.div
            aria-hidden="true"
            className="absolute bottom-5 left-[11px] top-5 w-px bg-[#10B981]"
            style={{ transformOrigin: "top" }}
            animate={{ scaleY: progressRatio }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.35, ease: EASE }
            }
          />

          <ol className="relative space-y-2">
            {capabilities.map((item, index) => {
              const isActive = index === activeIndex;
              const isCompleted = index < activeIndex;

              return (
                <li key={item.number} className="relative">
                  <MotionReveal delay={index * 0.035}>
                    <button
                      ref={(el) => {
                        itemRefs.current[index] = el;
                      }}
                      type="button"
                      data-index={index}
                      aria-current={isActive ? "step" : undefined}
                      aria-expanded={isActive}
                      onClick={() => handleSelect(index)}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onFocus={() => handleSelect(index)}
                      className="group flex w-full items-center gap-4 py-2.5 text-left transition-colors"
                    >
                      {/* Timeline Node */}
                      <span
                        aria-hidden="true"
                        className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center border transition-colors duration-200 ${
                          isActive
                            ? "border-[#10B981] bg-obsidian"
                            : isCompleted
                              ? "border-[#10B981]/60 bg-charcoal"
                              : "border-graphite bg-obsidian group-hover:border-steel"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 transition-colors duration-200 ${
                            isActive
                              ? "bg-[#10B981]"
                              : isCompleted
                                ? "bg-[#10B981]/70"
                                : "bg-steel/50 group-hover:bg-silver"
                          }`}
                        />
                      </span>

                      {/* Number & Title */}
                      <div className="flex min-w-0 items-baseline gap-3">
                        <span
                          className={`font-mono text-xs transition-colors duration-200 ${
                            isActive
                              ? "text-[#10B981]"
                              : isCompleted
                                ? "text-silver"
                                : "text-steel group-hover:text-silver"
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`font-heading text-base font-medium tracking-tight transition-colors duration-200 ${
                            isActive
                              ? "text-pearl"
                              : isCompleted
                                ? "text-silver"
                                : "text-muted group-hover:text-pearl"
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                    </button>

                    {/* Mobile Inline Details (< md) */}
                    {isActive && (
                      <div className="ml-10 border-l border-[#10B981]/40 pb-3 pl-4 pt-1 md:hidden">
                        <p className="font-mono text-xs leading-relaxed text-silver">
                          {item.description}
                        </p>
                      </div>
                    )}
                  </MotionReveal>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Right Column — Active Capability Details Panel (Desktop & Tablet) */}
        <div className="hidden md:col-span-7 md:block">
          <div className="sticky top-28 border border-graphite/80 bg-charcoal/40 p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCapability.number}
                initial={
                  prefersReducedMotion ? false : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  prefersReducedMotion ? undefined : { opacity: 0, y: -6 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { duration: 0.22, ease: EASE }
                }
                className="flex min-h-[210px] flex-col justify-between"
              >
                <div className="flex items-center justify-between border-b border-graphite/80 pb-4">
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-[#10B981]">
                      {activeCapability.number}
                    </span>
                    <span aria-hidden="true" className="text-graphite">
                      /
                    </span>
                    <span className="uppercase tracking-[0.16em] text-steel">
                      CAPABILITY
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 bg-[#10B981]"
                  />
                </div>

                <div className="my-auto py-8">
                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-pearl lg:text-3xl">
                    {activeCapability.title}
                  </h3>
                  <p className="mt-4 font-mono text-sm leading-relaxed text-silver">
                    {activeCapability.description}
                  </p>
                </div>

                <div className="border-t border-graphite/80 pt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-steel">
                  {activeIndex + 1} of {capabilities.length}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
