"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { CategoryFilter, FlowingCollectionItem } from "@/data/products";

interface FlowingMenuProps {
  items: FlowingCollectionItem[];
  onSelectCategory: (category: CategoryFilter) => void;
  align?: "left" | "center";
  showIndex?: boolean;
  showArrow?: boolean;
  dimInactive?: boolean;
  imageShape?: "rounded" | "square";
}

export function FlowingMenu({
  items,
  onSelectCategory,
  align = "left",
  showIndex = true,
  showArrow = true,
  dimInactive = true,
  imageShape = "rounded",
}: FlowingMenuProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="w-full border-t border-[#F8F6F2]/15">
      {items.map((item, idx) => {
        const isHovered = hoveredId === item.id;
        const isDimmed = dimInactive && hoveredId !== null && !isHovered;
        const indexStr = String(idx + 1).padStart(2, "0");

        return (
          <button
            key={item.id}
            type="button"
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            onFocus={() => setHoveredId(item.id)}
            onBlur={() => setHoveredId(null)}
            onClick={() => onSelectCategory(item.category)}
            className="group relative flex w-full cursor-pointer items-center justify-between overflow-hidden border-b border-[#F8F6F2]/15 px-5 py-6 text-left transition-opacity duration-300 sm:px-10 sm:py-8 md:px-16"
            style={{ opacity: isDimmed ? 0.42 : 1 }}
          >
            {/* Base Row Content */}
            <div
              className={`relative z-10 flex w-full items-center justify-between gap-4 transition-opacity duration-200 ${
                isHovered ? "md:opacity-0" : "opacity-100"
              }`}
            >
              <div
                className={`flex items-center gap-3.5 sm:gap-8 ${
                  align === "center" ? "mx-auto" : ""
                }`}
              >
                <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#F8F6F2]/15 bg-[#E6E1D8] md:hidden">
                  <img
                    src={item.image}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </span>
                {showIndex && (
                  <span className="hidden font-sans text-xs tracking-[0.2em] text-[#8C7A6B] sm:inline">
                    {indexStr}
                  </span>
                )}
                <div>
                  <h3 className="font-serif text-xl font-normal tracking-[-0.01em] text-[#F8F6F2] sm:text-4xl md:text-[2.75rem]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 font-sans text-[10px] tracking-[0.14em] text-[#8C7A6B] uppercase sm:mt-1 sm:text-xs">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              {showArrow && (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F8F6F2]/20 text-[#F8F6F2] transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </span>
              )}
            </div>

            {/* Liquid Hover-Band Marquee (GPU transform + opacity) */}
            <div
              className={`pointer-events-none absolute inset-0 z-20 hidden items-center bg-[#F8F6F2] text-[#141414] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex ${
                isHovered
                  ? "translate-y-0 opacity-100"
                  : "translate-y-full opacity-0"
              }`}
              aria-hidden="true"
            >
              <div className="flex w-max animate-flowing-marquee items-center whitespace-nowrap">
                {[0, 1, 2, 3].map((repeatIdx) => (
                  <div
                    key={repeatIdx}
                    className="flex items-center gap-8 pr-8"
                  >
                    <span className="font-serif text-3xl font-normal tracking-[-0.01em] text-[#141414] lg:text-4xl">
                      {item.title}
                    </span>
                    <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#8C7A6B]">
                      {item.subtitle}
                    </span>
                    <div
                      className={`h-14 w-24 shrink-0 overflow-hidden bg-[#E6E1D8] ${
                        imageShape === "rounded" ? "rounded-full" : "rounded-sm"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
