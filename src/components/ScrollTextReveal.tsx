"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";

interface ScrollTextRevealProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "h1" | "h2" | "p";
}

/**
 * Scroll-linked appear & disappear text reveal on desktop,
 * lightweight one-shot GPU reveal on mobile (< 768px) for locked 60fps scrolling.
 */
export function ScrollTextReveal({
  children,
  className = "",
  as = "div",
}: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    return () => window.removeEventListener("resize", check);
  }, []);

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

  return (
    <div ref={containerRef}>
      <motion.div
        style={isDesktop ? { opacity: exitOpacity, y: exitY } : undefined}
        className="will-change-transform"
      >
        <MotionTag
          initial={{ y: isDesktop ? 36 : 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: !isDesktop, amount: 0.15 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`will-change-transform ${className}`}
        >
          {children}
        </MotionTag>
      </motion.div>
    </div>
  );
}
