import { expertiseAreas } from "@/content/skills";
import { MotionReveal } from "./MotionReveal";

export function Expertise() {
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

      <div className="mt-12 grid grid-cols-1 border-t border-l border-graphite/80 sm:grid-cols-2 lg:grid-cols-4">
        {expertiseAreas.map((area, index) => (
          <MotionReveal key={area} delay={index * 0.04}>
            <div className="flex h-full flex-col justify-between border-r border-b border-graphite/80 bg-obsidian/40 p-6 transition-colors hover:bg-charcoal/50">
              <span className="font-mono text-xs text-steel">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-8 font-heading text-base font-medium tracking-tight text-pearl">
                {area}
              </h3>
            </div>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
