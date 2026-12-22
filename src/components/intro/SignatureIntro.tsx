"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MOTION_EASE } from "@/lib/motion";

const STORAGE_KEY = "portfolio_intro_seen";

export function SignatureIntro() {
  const prefersReducedMotion = useReducedMotion() === true;
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const alreadySeen = sessionStorage.getItem(STORAGE_KEY) === "true";
      const isDeepLink = window.location.pathname !== "/";

      if (alreadySeen || isDeepLink || prefersReducedMotion) {
        sessionStorage.setItem(STORAGE_KEY, "true");
        return;
      }

      sessionStorage.setItem(STORAGE_KEY, "true");
      const showTimer = window.setTimeout(() => setVisible(true), 0);
      const hideTimer = window.setTimeout(() => setVisible(false), 2100);

      return () => {
        window.clearTimeout(showTimer);
        window.clearTimeout(hideTimer);
      };
    } catch {
      // If sessionStorage is unavailable, do not block the portfolio.
    }
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: MOTION_EASE }}
          className="pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#121212] px-6"
        >
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
            className="flex w-full max-w-lg flex-col items-center"
          >
            {/* Step 1 — Initial Screen Label */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.2, ease: MOTION_EASE }}
              className="mb-6 font-mono text-[11px] uppercase tracking-[0.22em] text-steel"
            >
              PORTFOLIO / 2026
            </motion.p>

            {/* Step 2 — Handwritten SVG Signature ("Menna Baligh") */}
            <svg
              viewBox="0 0 520 110"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-auto w-full max-w-[340px] sm:max-w-[440px]"
            >
              {/* "Menna" */}
              <motion.path
                d="M 22 82 C 26 52, 34 26, 40 22 C 44 20, 46 58, 48 76 C 52 54, 62 24, 68 22 C 74 20, 74 62, 78 76 C 84 78, 92 70, 98 60 C 104 50, 94 46, 90 56 C 86 68, 96 78, 108 74 C 114 70, 118 54, 120 50 C 122 58, 120 74, 122 76 C 126 64, 134 50, 140 52 C 146 54, 144 72, 150 76 C 156 78, 162 60, 164 52 C 166 60, 166 74, 168 76 C 172 64, 180 50, 186 52 C 192 54, 190 72, 198 76 C 206 78, 218 66, 224 56 C 228 48, 216 46, 212 58 C 208 70, 218 78, 228 72 C 232 68, 234 56, 236 52 C 236 62, 238 76, 246 76"
                stroke="#F2F2F0"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: 0.75, delay: 0.2, ease: MOTION_EASE },
                  opacity: { duration: 0.1, delay: 0.2 },
                }}
              />

              {/* "Baligh" */}
              <motion.path
                d="M 278 24 C 276 44, 274 64, 272 80 M 274 26 C 296 20, 314 26, 310 40 C 306 50, 284 52, 276 52 C 298 50, 318 58, 312 72 C 306 82, 282 82, 274 78 C 290 78, 316 74, 326 62 C 334 50, 322 48, 318 60 C 314 72, 326 78, 336 72 C 340 66, 342 54, 344 50 C 344 62, 346 76, 354 76 C 364 76, 376 44, 378 24 C 378 18, 372 20, 370 32 C 366 52, 368 74, 378 76 C 386 78, 394 62, 396 52 C 396 62, 396 74, 404 76 C 414 78, 428 64, 434 54 C 438 46, 424 46, 420 58 C 416 70, 428 76, 436 68 C 440 62, 442 52, 444 50 C 444 66, 444 92, 434 100 C 424 106, 418 96, 428 86 C 440 74, 458 46, 464 24 C 464 44, 462 64, 462 76 C 468 62, 476 50, 482 52 C 488 54, 486 72, 494 76 C 500 78, 506 72, 510 66"
                stroke="#F2F2F0"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: 0.75, delay: 0.92, ease: MOTION_EASE },
                  opacity: { duration: 0.1, delay: 0.92 },
                }}
              />

              {/* "i" dot */}
              <motion.path
                d="M 396 36 C 397 35, 399 35, 399 37"
                stroke="#F2F2F0"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: { duration: 0.12, delay: 1.62, ease: MOTION_EASE },
                  opacity: { duration: 0.08, delay: 1.62 },
                }}
              />
            </svg>

            {/* Step 3 — Supporting Elements */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.3, delay: 1.7, ease: MOTION_EASE }}
              style={{ transformOrigin: "left" }}
              className="mt-5 h-px w-48 bg-graphite"
            />

            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 1.75, ease: MOTION_EASE }}
              className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-muted"
            >
              BACKEND DEVELOPER
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
