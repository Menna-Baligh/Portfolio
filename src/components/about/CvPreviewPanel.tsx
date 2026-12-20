"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/content/profile";
import { MOTION_EASE as EASE } from "@/lib/motion";

const CV_PATH = profile.cv.path;
const CV_PREVIEW_SRC = `${CV_PATH}#page=1&view=FitH&toolbar=0&navpanes=0&scrollbar=0`;

export function CvPreviewPanel() {
  const prefersReducedMotion = useReducedMotion() === true;

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        prefersReducedMotion ? { duration: 0 } : { duration: 0.55, ease: EASE }
      }
      className="space-y-4"
    >
      {/* Document Preview Frame */}
      <div className="border border-graphite bg-charcoal/50 p-2 transition-colors duration-200 hover:border-steel/80">
        <div className="flex items-center justify-between border-b border-graphite/80 px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-steel">
          <span>CURRICULUM VITAE</span>
          <span>PAGE 01</span>
        </div>

        <div className="mt-2 h-[380px] w-full overflow-hidden bg-pearl sm:h-[440px] lg:h-[460px]">
          <iframe
            src={CV_PREVIEW_SRC}
            title="Menna Baligh Curriculum Vitae — Page 1 Preview"
            className="h-full w-full border-0"
          />
        </div>
      </div>

      {/* CV Actions */}
      <div className="flex flex-wrap gap-3">
        <a
          href={CV_PATH}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex h-11 items-center gap-2 border border-pearl bg-pearl px-5 font-mono text-xs font-medium uppercase tracking-wider text-obsidian transition-colors hover:bg-silver"
        >
          VIEW FULL CV
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>

        <a
          href={CV_PATH}
          download={profile.cv.fileName}
          className="group inline-flex h-11 items-center gap-2 border border-steel/60 bg-transparent px-5 font-mono text-xs font-medium uppercase tracking-wider text-pearl transition-colors hover:border-silver hover:bg-charcoal/50"
        >
          DOWNLOAD CV
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </motion.div>
  );
}
