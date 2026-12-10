"use client";

import { useMemo, useState } from "react";
import { Ruler } from "lucide-react";
import { WHATSAPP_DIRECT_URL } from "@/data/products";
import { KineticButton } from "./KineticButton";
import { ScrollTextReveal } from "./ScrollTextReveal";

type WindowTreatment =
  | "Eyelet Curtain"
  | "Pleated Curtain"
  | "Roman Blind"
  | "Roller Blind"
  | "Bamboo Blind";

const TREATMENT_OPTIONS: WindowTreatment[] = [
  "Eyelet Curtain",
  "Pleated Curtain",
  "Roman Blind",
  "Roller Blind",
  "Bamboo Blind",
];

export function SizeEstimator() {
  const [widthFt, setWidthFt] = useState<string>("6");
  const [heightFt, setHeightFt] = useState<string>("8");
  const [treatment, setTreatment] = useState<WindowTreatment>("Eyelet Curtain");

  const calculation = useMemo(() => {
    const w = Math.max(1, parseFloat(widthFt) || 0);
    const h = Math.max(1, parseFloat(heightFt) || 0);
    const isCurtain =
      treatment === "Eyelet Curtain" || treatment === "Pleated Curtain";

    if (isCurtain) {
      const fullness = treatment === "Pleated Curtain" ? 2.3 : 2.0;
      const panels = Math.max(2, Math.ceil((w * fullness) / 4.5));
      const dropMeters = (h + 0.75) * 0.3048;
      const totalMeters = (panels * dropMeters).toFixed(1);
      return {
        mode: "curtain" as const,
        primaryMetric: `${panels} Panels · ~${totalMeters} Meters`,
        secondaryMetric: `Recommended cloth for ${w}×${h} ft window size`,
      };
    } else {
      const sqFt = (w * h).toFixed(1);
      return {
        mode: "blind" as const,
        primaryMetric: `${sqFt} sq.ft`,
        secondaryMetric: `Custom-fitted ${treatment.toLowerCase()} for ${w}×${h} ft window`,
      };
    }
  }, [widthFt, heightFt, treatment]);

  const whatsappHref = useMemo(() => {
    const msg = [
      `Hello Paradise Furnishing Fabrics!`,
      `I used your Size Calculator and would like to check the price:`,
      `• Type: ${treatment}`,
      `• Window Size: ${widthFt || 0} ft (W) × ${heightFt || 0} ft (H)`,
      `• Estimated Cloth / Size: ${calculation.primaryMetric}`,
      ``,
      `Please share fabric options and pricing.`,
    ].join("\n");
    return `${WHATSAPP_DIRECT_URL}?text=${encodeURIComponent(msg)}`;
  }, [treatment, widthFt, heightFt, calculation.primaryMetric]);

  return (
    <div className="rounded-sm border border-[#E6E1D8] bg-white p-6 sm:p-10 lg:p-12">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
        {/* Left Inputs */}
        <div className="space-y-6 lg:col-span-7">
          <ScrollTextReveal>
            <div className="flex items-center gap-2.5 text-[#8C7A6B]">
              <Ruler className="h-4 w-4" strokeWidth={1.5} />
              <span className="font-sans text-[11px] uppercase tracking-[0.22em]">
                Window Size Tool
              </span>
            </div>

            <h2 className="mt-2 font-serif text-3xl font-normal tracking-[-0.01em] text-[#141414] sm:text-4xl">
              Curtain &amp; Blind Size Calculator
            </h2>
            <p className="mt-2 max-w-xl font-sans text-sm leading-relaxed text-[#8C7A6B]">
              Enter your window size to check how much cloth or blind size you
              need.
            </p>
          </ScrollTextReveal>

          {/* Style Selector */}
          <div>
            <p className="mb-2.5 font-sans text-[11px] uppercase tracking-[0.16em] text-[#8C7A6B]">
              Select Curtain or Blind Type
            </p>
            <div className="flex flex-wrap gap-2">
              {TREATMENT_OPTIONS.map((option) => {
                const active = treatment === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTreatment(option)}
                    className={`cursor-pointer rounded-full border px-4 py-2 font-sans text-xs transition-colors duration-200 ${
                      active
                        ? "border-[#141414] bg-[#141414] text-[#F8F6F2]"
                        : "border-[#E6E1D8] bg-[#F8F6F2] text-[#141414] hover:border-[#8C7A6B]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Numeric Inputs */}
          <div className="grid grid-cols-2 gap-4 sm:max-w-md">
            <div>
              <label
                htmlFor="window-width"
                className="block font-sans text-[11px] uppercase tracking-[0.16em] text-[#8C7A6B]"
              >
                Window Width (ft)
              </label>
              <input
                id="window-width"
                type="number"
                min="1"
                max="40"
                step="0.5"
                value={widthFt}
                onChange={(e) => setWidthFt(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-[#E6E1D8] bg-[#F8F6F2] px-3.5 py-2.5 font-sans text-base font-medium text-[#141414] focus:border-[#8C7A6B] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="window-height"
                className="block font-sans text-[11px] uppercase tracking-[0.16em] text-[#8C7A6B]"
              >
                Window Height (ft)
              </label>
              <input
                id="window-height"
                type="number"
                min="1"
                max="25"
                step="0.5"
                value={heightFt}
                onChange={(e) => setHeightFt(e.target.value)}
                className="mt-1.5 w-full rounded-sm border border-[#E6E1D8] bg-[#F8F6F2] px-3.5 py-2.5 font-sans text-base font-medium text-[#141414] focus:border-[#8C7A6B] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Right Result Summary */}
        <div className="flex flex-col justify-between rounded-sm border border-[#E6E1D8] bg-[#F8F6F2] p-6 sm:p-8 lg:col-span-5">
          <div>
            <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-[#8C7A6B]">
              Estimated Cloth / Size Needed
            </p>
            <p className="mt-3 font-serif text-3xl font-medium text-[#141414] sm:text-4xl">
              {calculation.primaryMetric}
            </p>
            <p className="mt-2 font-sans text-xs leading-relaxed text-[#8C7A6B]">
              {calculation.secondaryMetric}
            </p>
          </div>

          <div className="mt-8 border-t border-[#E6E1D8] pt-6">
            <KineticButton
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              variant="emerald"
            >
              Get Price on WhatsApp
            </KineticButton>
            <p className="mt-3 font-sans text-[11px] text-[#8C7A6B]">
              Includes free home measurement anywhere in Vijayawada.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
