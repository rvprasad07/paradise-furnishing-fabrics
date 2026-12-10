"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [phase, setPhase] = useState<"ring" | "logo" | "exit">("ring");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("paradise_preloader_seen") === "1") {
        return;
      }
      sessionStorage.setItem("paradise_preloader_seen", "1");
    } catch {
      // Ignore sessionStorage restrictions
    }

    setVisible(true);

    const logoTimer = window.setTimeout(() => setPhase("logo"), 900);
    const exitTimer = window.setTimeout(() => setPhase("exit"), 1500);
    const hideTimer = window.setTimeout(() => setVisible(false), 2100);

    return () => {
      window.clearTimeout(logoTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="paradise-preloader"
          initial={{ transform: "translate3d(0, 0%, 0)" }}
          animate={{
            transform:
              phase === "exit"
                ? "translate3d(0, -100%, 0)"
                : "translate3d(0, 0%, 0)",
          }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8F6F2] will-change-transform"
          aria-hidden="true"
        >
          <div className="relative flex h-28 w-28 items-center justify-center">
            {/* Rotating Muted Bronze Ring (0.0s - 0.9s) */}
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full will-change-transform"
              initial={{ opacity: 1, rotate: 0 }}
              animate={{
                opacity: phase === "ring" ? 1 : 0,
                rotate: 220,
              }}
              transition={{
                rotate: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.35, ease: "easeOut" },
              }}
            >
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#E6E1D8"
                strokeWidth="1.5"
              />
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#8C7A6B"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeDasharray="190 90"
              />
            </motion.svg>

            {/* Logo Reveal (0.9s - 1.5s) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{
                opacity: phase === "ring" ? 0 : 1,
                scale: phase === "ring" ? 0.92 : 1,
              }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-[#E6E1D8] bg-[#F8F6F2] will-change-transform"
            >
              <img
                src="/logo.png"
                alt="Paradise Furnishing Fabrics"
                className="h-full w-full scale-[1.18] object-cover"
              />
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{
              opacity: phase === "logo" ? 0.75 : 0,
              y: phase === "logo" ? 0 : 6,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mt-4 font-sans text-[11px] uppercase tracking-[0.28em] text-[#8C7A6B]"
          >
            Vijayawada · Est. 1993
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
