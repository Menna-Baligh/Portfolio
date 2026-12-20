"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE as EASE } from "@/lib/motion";

interface CapabilityModule {
  id: string;
  title: string;
  items: string;
  primary?: boolean;
}

interface CapabilityGroup {
  id: string;
  label: string;
  modules: CapabilityModule[];
}

const capabilityGroups: CapabilityGroup[] = [
  {
    id: "core-engineering",
    label: "GROUP 01 — CORE ENGINEERING",
    modules: [
      {
        id: "backend-dev",
        title: "Backend Development",
        items:
          "PHP · Laravel · RESTful APIs · OOP · MVC · Queues & Jobs · Laravel Reverb",
        primary: true,
      },
      {
        id: "database-arch",
        title: "Database & Architecture",
        items:
          "MySQL · Eloquent ORM · Database Design · Query Optimization · Multi-tenancy · Modular Design",
      },
    ],
  },
  {
    id: "application-engineering",
    label: "GROUP 02 — APPLICATION ENGINEERING",
    modules: [
      {
        id: "auth-security",
        title: "Authentication & Security",
        items:
          "Sanctum · JWT · Spatie Permissions · RBAC · Google OAuth · OTP",
      },
      {
        id: "testing-docs",
        title: "Testing & API Documentation",
        items:
          "Pest · Unit Testing · Feature Testing · Postman · Scribe · Scalar · Swagger",
      },
    ],
  },
  {
    id: "ecosystem-tools",
    label: "GROUP 03 — ECOSYSTEM & TOOLS",
    modules: [
      {
        id: "integrations",
        title: "Third-Party Integrations",
        items:
          "Paymob · Stripe · PayPal · Firebase · Brevo · Vonage · Azure Blob Storage · Gemini API · Groq API",
      },
      {
        id: "dev-deploy",
        title: "Development & Deployment",
        items: "Git · GitHub · VS Code · Railway · cPanel · GitHub Actions",
      },
      {
        id: "frontend-basics",
        title: "Frontend Basics",
        items: "HTML5 · CSS3 · Bootstrap · JavaScript · Blade",
      },
    ],
  },
];

export function CapabilityMap() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <div className="space-y-8" onMouseLeave={() => setActiveId(null)}>
      {capabilityGroups.map((group, groupIndex) => (
        <motion.div
          key={group.id}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.45, delay: groupIndex * 0.08, ease: EASE }
          }
          className="border border-graphite/80 bg-charcoal/25 p-5 sm:p-6"
        >
          <div className="flex items-center justify-between border-b border-graphite/80 pb-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-steel">
              {group.label}
            </h3>
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 transition-colors duration-200 ${
                group.modules.some((m) => m.id === activeId)
                  ? "bg-[#10B981]"
                  : "bg-graphite"
              }`}
            />
          </div>

          <div
            className={`mt-5 grid gap-4 ${
              group.id === "core-engineering"
                ? "lg:grid-cols-12"
                : group.id === "application-engineering"
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3"
            }`}
          >
            {group.modules.map((mod) => {
              const isActive = activeId === mod.id;
              const colSpan =
                group.id === "core-engineering"
                  ? mod.primary
                    ? "lg:col-span-7"
                    : "lg:col-span-5"
                  : "";

              return (
                <button
                  key={mod.id}
                  type="button"
                  onMouseEnter={() => setActiveId(mod.id)}
                  onFocus={() => setActiveId(mod.id)}
                  onClick={() =>
                    setActiveId((prev) => (prev === mod.id ? null : mod.id))
                  }
                  aria-pressed={isActive}
                  className={`${colSpan} border p-5 text-left transition-colors duration-200 ${
                    isActive
                      ? "border-silver/60 bg-obsidian/90"
                      : "border-graphite/80 bg-obsidian/50 hover:border-steel/80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h4
                      className={`font-heading text-base font-medium tracking-tight transition-colors ${
                        isActive ? "text-pearl" : "text-silver"
                      }`}
                    >
                      {mod.title}
                    </h4>
                    {mod.primary && (
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[#10B981]">
                        CORE
                      </span>
                    )}
                  </div>
                  <p className="mt-3 font-mono text-xs leading-relaxed text-muted">
                    {mod.items}
                  </p>
                </button>
              );
            })}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
