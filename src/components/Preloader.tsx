"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/lib/motion";

/**
 * Quick first-visit intro: the cup fills, steam rises, the marigold curtain lifts.
 * Shown once per browser session and skipped entirely for reduced motion.
 */
export default function Preloader() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem("cc-intro") === "1";
    } catch {
      seen = false;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (seen || reduced) {
      try {
        window.sessionStorage.removeItem("cc-intro-active");
      } catch {
        /* ignore */
      }
      // One-time sync with sessionStorage / media query after mount.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShow(false);
      window.dispatchEvent(new Event("cc:intro-leave"));
      return;
    }

    // Mark "in progress" now; only record "seen" once the intro has actually
    // finished, so a cancelled mount (React Strict Mode, quick reload) replays it.
    try {
      window.sessionStorage.setItem("cc-intro-active", "1");
    } catch {
      /* private mode — intro simply plays again next time */
    }

    window.dispatchEvent(new Event("cc:lenis-stop"));
    const timer = window.setTimeout(() => {
      try {
        window.sessionStorage.setItem("cc-intro", "1");
        window.sessionStorage.removeItem("cc-intro-active");
      } catch {
        /* ignore */
      }
      window.dispatchEvent(new Event("cc:intro-leave"));
      setShow(false);
    }, 1500);
    return () => {
      window.clearTimeout(timer);
      try {
        window.sessionStorage.removeItem("cc-intro-active");
      } catch {
        /* ignore */
      }
      window.dispatchEvent(new Event("cc:lenis-start"));
    };
  }, []);

  useEffect(() => {
    if (!show) window.dispatchEvent(new Event("cc:lenis-start"));
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 overflow-hidden border-b-[6px] border-ink bg-marigold text-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          {/* Halftone + colour shapes */}
          <div className="bg-dots pointer-events-none absolute inset-0 opacity-40" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border-2 border-ink bg-tomato" />
          <div className="pointer-events-none absolute -bottom-20 -left-14 h-64 w-64 rotate-12 rounded-[36px] border-2 border-ink bg-pistachio" />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative text-[11px] font-extrabold uppercase tracking-[0.32em] text-ink"
          >
            Tiruchirappalli · Est. 2024
          </motion.p>

          <svg
            width="118"
            height="112"
            viewBox="0 0 104 100"
            fill="none"
            aria-hidden="true"
            className="relative drop-shadow-[5px_5px_0_#1e120b]"
          >
            <defs>
              <clipPath id="preloader-cup-clip">
                <path d="M33 49h38v7c0 10.8-8.2 19-19 19s-19-8.2-19-19v-7z" />
              </clipPath>
            </defs>
            <g stroke="#e8452c" strokeWidth="3" strokeLinecap="round">
              <path className="steam" d="M40 32c-2.5-4 2.5-6.5 0-11" />
              <path className="steam steam-2" d="M52 30c-2.5-4.5 2.5-7 0-12" />
              <path className="steam steam-3" d="M64 32c-2.5-4 2.5-6.5 0-11" />
            </g>
            <path d="M18 86h68" stroke="#1e120b" strokeWidth="3.2" strokeLinecap="round" />
            <path
              d="M30 46h44v10c0 12.5-9.5 22-22 22S30 68.5 30 56V46z"
              fill="#fffbf2"
              stroke="#1e120b"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path
              d="M74 52h3.5c5 0 8.5 3.5 8.5 8s-3.5 8-8.5 8H72"
              stroke="#1e120b"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <motion.rect
              x="33"
              y="49"
              width="38"
              height="31"
              fill="#e8452c"
              clipPath="url(#preloader-cup-clip)"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.15, ease: EASE }}
              style={{ transformOrigin: "52px 80px" }}
            />
          </svg>

          <div className="relative overflow-hidden pb-1">
            <motion.p
              initial={{ y: "115%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
              className="font-display text-4xl font-black tracking-tight text-ink sm:text-5xl"
            >
              Cafe Corner
            </motion.p>
          </div>

          <div className="relative h-2 w-44 overflow-hidden rounded-full border-2 border-ink bg-cream">
            <motion.div
              className="h-full w-full origin-left bg-tomato"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
