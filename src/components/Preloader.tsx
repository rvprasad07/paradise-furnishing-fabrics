"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Preloader() {
  // Start visible=true so the loading curtain & logo appear BEFORE the website is revealed
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<"ring" | "logo" | "exit">("ring");

  useEffect(() => {
    try {
      if (sessionStorage.getItem("paradise_preloader_seen") === "1") {
        setVisible(false);
        return;
      }
      sessionStorage.setItem("paradise_preloader_seen", "1");
    } catch {
      // Ignore sessionStorage restrictions
    }

    document.body.style.overflow = "hidden";

    const logoTimer = window.setTimeout(() => setPhase("logo"), 650);
    const exitTimer = window.setTimeout(() => setPhase("exit"), 1350);
    const hideTimer = window.setTimeout(() => {
      document.body.style.overflow = "";
      setVisible(false);
    }, 1900);

    return () => {
      document.body.style.overflow = "";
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
          transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8F6F2] px-6 text-center will-change-transform"
          aria-hidden="true"
        >
          <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
            {/* Rotating Muted Bronze Ring */}
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full will-change-transform"
              initial={{ opacity: 1, rotate: 0 }}
              animate={{
                opacity: phase === "ring" ? 1 : 0,
                rotate: 240,
              }}
              transition={{
                rotate: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.3, ease: "easeOut" },
              }}
            >
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#E6E1D8"
                strokeWidth="1.75"
              />
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#8C7A6B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="190 90"
              />
            </motion.svg>

            {/* Circular Logo Reveal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{
                opacity: phase === "ring" ? 0 : 1,
                scale: phase === "ring" ? 0.88 : 1,
              }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border border-[#E6E1D8] bg-[#F8F6F2] shadow-sm will-change-transform sm:h-24 sm:w-24"
            >
              <img
                src="/logo.png"
                alt="Paradise Furnishing Fabrics"
                className="h-full w-full scale-[1.18] object-cover"
              />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{
              opacity: phase === "ring" ? 0 : 1,
              y: phase === "ring" ? 8 : 0,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="mt-4"
          >
            <p className="font-serif text-lg font-medium text-[#141414] sm:text-xl">
              Paradise Furnishing Fabrics
            </p>
            <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.26em] text-[#8C7A6B]">
              Vijayawada · Est. 1993
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
