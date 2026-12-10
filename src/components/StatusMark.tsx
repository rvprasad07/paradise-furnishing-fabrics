"use client";

import { motion } from "motion/react";

export type StatusMarkState = "pending" | "running" | "done";

interface StatusMarkProps {
  status: StatusMarkState;
  doneColor?: string;
  strike?: boolean;
  size?: number;
  label?: string;
}

export function StatusMark({
  status,
  doneColor = "#1B5E20",
  strike = false,
  size = 22,
  label,
}: StatusMarkProps) {
  const strokeColor =
    status === "done"
      ? doneColor
      : status === "running"
      ? "#8C7A6B"
      : "#B8AFA4";

  return (
    <span className="inline-flex items-center gap-2.5">
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Outer Circle */}
        <motion.circle
          cx="12"
          cy="12"
          r="9.5"
          stroke={strokeColor}
          strokeWidth="1.5"
          initial={false}
          animate={{
            stroke: strokeColor,
            scale: status === "done" ? [1, 1.08, 1] : 1,
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Running Spinner Arc */}
        {status === "running" && (
          <motion.circle
            cx="12"
            cy="12"
            r="9.5"
            stroke="#141414"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeDasharray="18 44"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 0.9, ease: "linear" }}
            style={{ transformOrigin: "12px 12px" }}
          />
        )}

        {/* Done Checkmark */}
        <motion.path
          d="M8.2 12.4L10.8 15L16.2 9.4"
          stroke={doneColor}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={{
            pathLength: status === "done" ? 1 : 0,
            opacity: status === "done" ? 1 : 0,
          }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Pending center dot */}
        <motion.circle
          cx="12"
          cy="12"
          r="2"
          fill="#8C7A6B"
          initial={false}
          animate={{
            opacity: status === "pending" ? 0.65 : 0,
            scale: status === "pending" ? 1 : 0,
          }}
          transition={{ duration: 0.2 }}
        />
      </svg>

      {label && (
        <span
          className={`text-sm transition-colors duration-300 ${
            status === "done"
              ? "text-[#141414] font-medium"
              : "text-[#8C7A6B]"
          } ${strike && status === "done" ? "line-through" : ""}`}
        >
          {label}
        </span>
      )}
    </span>
  );
}
