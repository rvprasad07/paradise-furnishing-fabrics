"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";

const PLACEHOLDERS = [
  "Search blackout curtains...",
  "Search Roman blinds...",
  "Search sofa fabrics...",
];

interface ExpandingSearchProps {
  value: string;
  onChange: (value: string) => void;
}

export function ExpandingSearch({ value, onChange }: ExpandingSearchProps) {
  const [expanded, setExpanded] = useState(false);
  const [placeholderIdx, setPlaceholderIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPlaceholderIdx((prev) => (prev + 1) % PLACEHOLDERS.length);
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  const handleOpen = () => {
    setExpanded(true);
    window.setTimeout(() => {
      inputRef.current?.focus();
    }, 120);
  };

  const handleClearOrClose = () => {
    if (value.trim().length > 0) {
      onChange("");
      inputRef.current?.focus();
    } else {
      setExpanded(false);
    }
  };

  return (
    <div className="relative flex h-11 items-center justify-end">
      {/* Collapsed 44px Circular Trigger */}
      <button
        type="button"
        onClick={handleOpen}
        aria-label="Search fabrics and collections"
        className={`flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#E6E1D8] bg-[#F8F6F2] text-[#141414] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[#8C7A6B] ${
          expanded || value
            ? "pointer-events-none scale-90 opacity-0"
            : "scale-100 opacity-100"
        }`}
      >
        <Search className="h-4 w-4" strokeWidth={1.5} />
      </button>

      {/* Expanded Search Pill (GPU clip-path + opacity + transform) */}
      <div
        className={`absolute right-0 top-0 flex h-11 w-[260px] items-center rounded-full border border-[#8C7A6B]/50 bg-[#F8F6F2] px-3.5 shadow-sm transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[300px] ${
          expanded || value
            ? "pointer-events-auto opacity-100 [clip-path:inset(0_0_0_0_round_9999px)]"
            : "pointer-events-none opacity-0 [clip-path:inset(0_0_0_84%_round_9999px)]"
        }`}
      >
        <Search
          className="mr-2.5 h-4 w-4 shrink-0 text-[#8C7A6B]"
          strokeWidth={1.5}
        />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={PLACEHOLDERS[placeholderIdx]}
          aria-label="Search curated showroom catalog"
          className="w-full bg-transparent font-sans text-xs text-[#141414] placeholder:text-[#8C7A6B]/80 focus:outline-none sm:text-[13px]"
        />
        <button
          type="button"
          onClick={handleClearOrClose}
          aria-label={value ? "Clear search" : "Close search"}
          className="ml-1.5 flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#8C7A6B] transition-colors hover:bg-[#E6E1D8]/60 hover:text-[#141414]"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
