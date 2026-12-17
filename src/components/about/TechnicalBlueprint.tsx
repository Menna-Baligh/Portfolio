"use client";

import { motion, useReducedMotion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1] as const;

const layers = [
  {
    number: "01",
    name: "CLIENT LAYER",
    items: ["Web Application", "Mobile Application"],
  },
  {
    number: "02",
    name: "API LAYER",
    items: ["REST API", "Authentication", "Request Validation"],
  },
  {
    number: "03",
    name: "APPLICATION LAYER",
    items: ["Business Logic", "Services", "Background Jobs"],
  },
  {
    number: "04",
    name: "DATA LAYER",
    items: ["MySQL", "Database Relations", "Data Storage"],
  },
  {
    number: "05",
    name: "INTEGRATION LAYER",
    items: ["Third-Party APIs", "Notifications", "Real-time Communication"],
  },
];

export function TechnicalBlueprint() {
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={
        prefersReducedMotion ? { duration: 0 } : { duration: 0.5, ease: EASE }
      }
      aria-label="Backend system architecture blueprint"
      className="relative border border-graphite bg-charcoal/40 p-5 sm:p-6"
    >
      {/* Subtle Blueprint Grid Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(37,40,46,0.35)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,40,46,0.35)_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"
      />

      {/* Blueprint Header Annotations */}
      <div className="relative flex items-center justify-between border-b border-graphite/80 pb-3 font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
        <span>SYSTEM ARCHITECTURE</span>
        <span className="flex items-center gap-2 text-silver">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 bg-[#10B981]"
          />
          API FLOW
        </span>
      </div>

      {/* Architecture Layers */}
      <div className="relative mt-5 space-y-3">
        {layers.map((layer, index) => (
          <motion.div
            key={layer.number}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.45, delay: 0.1 + index * 0.08, ease: EASE }
            }
            className="relative"
          >
            {/* Vertical Connector Line */}
            {index < layers.length - 1 && (
              <motion.div
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        duration: 0.35,
                        delay: 0.2 + index * 0.08,
                        ease: EASE,
                      }
                }
                style={{ transformOrigin: "top" }}
                className="absolute -bottom-3 left-3.5 h-3 w-px bg-steel/60"
              />
            )}

            <div className="border border-graphite/90 bg-obsidian/80 px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span className="text-[#10B981]">{layer.number}</span>
                  <span aria-hidden="true" className="text-graphite">
                    —
                  </span>
                  <span className="text-pearl">{layer.name}</span>
                </div>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 border border-steel/80 bg-charcoal"
                />
              </div>

              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-muted">
                {layer.items.map((item, itemIndex) => (
                  <span key={item} className="inline-flex items-center gap-3">
                    <span>{item}</span>
                    {itemIndex < layer.items.length - 1 && (
                      <span aria-hidden="true" className="text-graphite">
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Blueprint Footer Coordinate */}
      <div className="relative mt-4 flex items-center justify-between border-t border-graphite/80 pt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
        <span>DATA LAYER / INTEGRATIONS</span>
        <span>REV 01</span>
      </div>
    </motion.div>
  );
}
