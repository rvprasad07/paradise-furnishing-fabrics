"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

interface ShuffleTextProps {
  text: string;
  className?: string;
  triggerOnHover?: boolean;
  intervalMs?: number;
}

export function ShuffleText({
  text,
  className = "",
  triggerOnHover = true,
  intervalMs = 0,
}: ShuffleTextProps) {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number | null>(null);

  const runShuffle = useCallback(() => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
    }

    const totalFrames = 24;
    let frame = 0;

    const step = () => {
      frame += 1;
      const progress = frame / totalFrames;
      const lockedCount = Math.floor(progress * text.length);

      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "·" || char === ".") return char;
          if (idx < lockedCount) return char;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join("");

      setDisplay(next);

      if (frame < totalFrames) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        setDisplay(text);
      }
    };

    rafRef.current = requestAnimationFrame(step);
  }, [text]);

  useEffect(() => {
    const startTimer = window.setTimeout(() => {
      runShuffle();
    }, 350);

    let loopTimer: number | undefined;
    if (intervalMs > 0) {
      loopTimer = window.setInterval(runShuffle, intervalMs);
    }

    return () => {
      window.clearTimeout(startTimer);
      if (loopTimer) window.clearInterval(loopTimer);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [runShuffle, intervalMs]);

  return (
    <span
      onMouseEnter={triggerOnHover ? runShuffle : undefined}
      className={className}
    >
      {display}
    </span>
  );
}
