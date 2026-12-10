"use client";

import { useState } from "react";
import { MapPin, Phone, Clock, Navigation, Sparkles } from "lucide-react";
import { SHOWROOMS } from "@/data/products";

export function ShowroomsSwitcher() {
  const [activeId, setActiveId] = useState<"governorpet" | "patamata">(
    "governorpet"
  );

  const activeShowroom =
    SHOWROOMS.find((s) => s.id === activeId) ?? SHOWROOMS[0];

  return (
    <div className="rounded-sm border border-[#E6E1D8] bg-white">
      {/* 2-Tab Architectural Header */}
      <div className="grid grid-cols-2 border-b border-[#E6E1D8]">
        {SHOWROOMS.map((showroom) => {
          const isActive = showroom.id === activeId;
          return (
            <button
              key={showroom.id}
              type="button"
              onClick={() => setActiveId(showroom.id)}
              className={`cursor-pointer px-3.5 py-4 text-left transition-colors duration-200 sm:px-8 sm:py-6 ${
                isActive
                  ? "bg-[#141414] text-[#F8F6F2]"
                  : "bg-[#F8F6F2]/60 text-[#141414] hover:bg-[#F8F6F2]"
              }`}
            >
              <div className="flex flex-col items-start justify-between gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
                <span className="font-serif text-lg font-normal sm:text-2xl">
                  {showroom.name}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-sans text-[10px] uppercase tracking-[0.14em] ${
                    showroom.id === "patamata"
                      ? isActive
                        ? "bg-[#1B5E20] text-[#F8F6F2]"
                        : "bg-[#1B5E20]/12 text-[#1B5E20]"
                      : isActive
                      ? "bg-[#8C7A6B]/30 text-[#F8F6F2]"
                      : "bg-[#E6E1D8] text-[#8C7A6B]"
                  }`}
                >
                  {showroom.badge}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Showroom Details */}
      <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
        <div className="space-y-5 lg:col-span-8">
          <div className="flex items-start gap-3">
            <MapPin
              className="mt-1 h-4 w-4 shrink-0 text-[#8C7A6B]"
              strokeWidth={1.5}
            />
            <div>
              <p className="font-sans text-[11px] uppercase tracking-[0.18em] text-[#8C7A6B]">
                Store Address
              </p>
              <p className="mt-1 font-serif text-xl text-[#141414] sm:text-2xl">
                {activeShowroom.address}
              </p>
              <p className="mt-1 font-sans text-xs text-[#8C7A6B]">
                Landmark: {activeShowroom.landmark}
              </p>
            </div>
          </div>

          <div className="grid gap-4 border-t border-[#E6E1D8] pt-5 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0 text-[#8C7A6B]"
                strokeWidth={1.5}
              />
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#8C7A6B]">
                  Store Hours
                </p>
                <p className="mt-1 font-sans text-sm font-medium text-[#141414]">
                  {activeShowroom.hours}
                </p>
                <p
                  className={`mt-0.5 font-sans text-xs font-medium ${
                    activeShowroom.id === "patamata"
                      ? "text-[#1B5E20]"
                      : "text-[#8C7A6B]"
                  }`}
                >
                  {activeShowroom.sundayNote}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Sparkles
                className="mt-0.5 h-4 w-4 shrink-0 text-[#8C7A6B]"
                strokeWidth={1.5}
              />
              <div>
                <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-[#8C7A6B]">
                  Store Services
                </p>
                <p className="mt-1 font-sans text-xs leading-relaxed text-[#141414]/80">
                  Same-Day Delivery · Free Home Measurement · Credit &amp; Debit
                  Cards accepted
                </p>
              </div>
            </div>
          </div>

          {activeShowroom.accessibilityNote && (
            <div className="rounded-sm border border-[#E6E1D8] bg-[#F8F6F2] px-4 py-3 font-sans text-xs leading-relaxed text-[#141414]/85">
              <span className="font-medium text-[#8C7A6B]">
                Store Note:{" "}
              </span>
              {activeShowroom.accessibilityNote}
            </div>
          )}
        </div>

        {/* Right Actions */}
        <div className="flex flex-col gap-3 border-t border-[#E6E1D8] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <a
            href={activeShowroom.phoneHref}
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#141414] px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#F8F6F2] transition-opacity hover:opacity-90"
          >
            <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
            Call Store · {activeShowroom.phoneDisplay}
          </a>

          <a
            href={activeShowroom.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#8C7A6B] bg-transparent px-6 py-3.5 font-sans text-xs font-medium uppercase tracking-[0.14em] text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F8F6F2]"
          >
            <Navigation className="h-3.5 w-3.5" strokeWidth={1.5} />
            Get Directions
          </a>
        </div>
      </div>
    </div>
  );
}
