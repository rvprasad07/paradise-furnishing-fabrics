"use client";

import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

interface KineticButtonProps {
  children: ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: "charcoal" | "emerald" | "light";
  className?: string;
}

export function KineticButton({
  children,
  href,
  target,
  rel,
  onClick,
  type = "button",
  variant = "charcoal",
  className = "",
}: KineticButtonProps) {
  const pillStyles = {
    charcoal: "bg-[#141414] text-[#F8F6F2] border border-[#141414]",
    emerald: "bg-[#1B5E20] text-[#F8F6F2] border border-[#1B5E20]",
    light: "bg-[#F8F6F2] text-[#141414] border border-[#F8F6F2]",
  }[variant];

  const badgeStyles = {
    charcoal: "bg-[#F8F6F2] text-[#141414]",
    emerald: "bg-[#F8F6F2] text-[#1B5E20]",
    light: "bg-[#141414] text-[#F8F6F2]",
  }[variant];

  const inner = (
    <span
      className={`group relative inline-flex items-center rounded-full py-1.5 pl-5 pr-1.5 font-sans text-[13px] font-medium tracking-[0.02em] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${pillStyles} ${className}`}
    >
      {/* Left incoming arrow circle on hover */}
      <span
        className={`pointer-events-none absolute left-1.5 flex h-8 w-8 items-center justify-center rounded-full opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:scale-100 scale-75 ${badgeStyles}`}
        aria-hidden="true"
      >
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
      </span>

      {/* Label glides right on hover to make room for left badge */}
      <span className="inline-block pr-3 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-8">
        {children}
      </span>

      {/* Right resting arrow circle */}
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-75 group-hover:opacity-0 ${badgeStyles}`}
        aria-hidden="true"
      >
        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
      </span>
    </span>
  );

  if (href) {
    return (
      <a href={href} target={target} rel={rel} className="inline-block">
        {inner}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className="inline-block cursor-pointer">
      {inner}
    </button>
  );
}
