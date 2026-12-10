"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface ScrollTextRevealProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "h1" | "h2" | "p";
  splitWords?: boolean;
  text?: string;
}

/**
 * Scroll-linked appear & disappear text reveal.
 * Animates only GPU-composited properties (transform, opacity).
 */
export function ScrollTextReveal({
  children,
  className = "",
  as = "div",
  splitWords = false,
  text,
}: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track exit progress as the element leaves the top of the viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const exitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);
  const exitY = useTransform(scrollYProgress, [0, 0.85], [0, -20]);

  const MotionTag =
    as === "h1"
      ? motion.h1
      : as === "h2"
      ? motion.h2
      : as === "p"
      ? motion.p
      : motion.div;

  if (splitWords && text) {
    const words = text.split(" ");
    return (
      <div ref={containerRef} className="overflow-hidden">
        <motion.div
          style={{ opacity: exitOpacity, y: exitY }}
          className={`will-change-transform ${className}`}
        >
          {words.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="mr-[0.24em] inline-block overflow-hidden align-bottom"
            >
              <motion.span
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: false, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.035, 0.35),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block will-change-transform"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={containerRef}>
      <motion.div style={{ opacity: exitOpacity, y: exitY }} className="will-change-transform">
        <MotionTag
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className={`will-change-transform ${className}`}
        >
          {children}
        </MotionTag>
      </motion.div>
    </div>
  );
}
