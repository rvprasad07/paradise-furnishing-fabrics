"use client";

import { useEffect, useId, useState, type ReactNode } from "react";

interface GlassSurfaceProps {
  children: ReactNode;
  width?: number;
  height?: number;
  borderRadius?: number;
  distortionScale?: number;
  redOffset?: number;
  greenOffset?: number;
  blueOffset?: number;
  refraction?: boolean;
  onClick?: () => void;
  className?: string;
}

export function GlassSurface({
  children,
  width = 310,
  height = 56,
  borderRadius = 28,
  distortionScale = -110,
  redOffset = 0,
  greenOffset = 3,
  blueOffset = 6,
  refraction = true,
  onClick,
  className = "",
}: GlassSurfaceProps) {
  const filterId = useId().replace(/:/g, "");
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkViewport = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    checkViewport();
    window.addEventListener("resize", checkViewport, { passive: true });
    return () => window.removeEventListener("resize", checkViewport);
  }, []);

  // Strictly refraction={false} on mobile viewports (< 768px) for locked 60fps scrolling
  const useRefraction = refraction && isDesktop;

  return (
    <div
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      style={{
        width: `${width}px`,
        maxWidth: "calc(100vw - 24px)",
        height: `${height}px`,
        borderRadius: `${borderRadius}px`,
        backdropFilter: useRefraction
          ? `url(#glass-refract-${filterId}) blur(14px) saturate(1.25)`
          : "blur(14px) saturate(1.2)",
        WebkitBackdropFilter: "blur(14px) saturate(1.2)",
      }}
      className={`relative flex items-center justify-center border border-[#F8F6F2]/40 bg-[#141414]/82 text-[#F8F6F2] shadow-[0_14px_40px_rgba(20,20,20,0.22)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.02] active:scale-[0.98] ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {useRefraction && (
        <svg className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter
              id={`glass-refract-${filterId}`}
              x="-10%"
              y="-10%"
              width="120%"
              height="120%"
            >
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.015 0.04"
                numOctaves="2"
                seed="4"
                result="noise"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="noise"
                scale={distortionScale * 0.12}
                xChannelSelector="R"
                yChannelSelector="G"
                result="displaced"
              />
              <feOffset in="displaced" dx={redOffset * 0.15} dy="0" result="r" />
              <feOffset in="displaced" dx={greenOffset * 0.15} dy="0" result="g" />
              <feOffset in="displaced" dx={blueOffset * 0.15} dy="0" result="b" />
              <feBlend in="r" in2="g" mode="screen" result="rg" />
              <feBlend in="rg" in2="b" mode="screen" />
            </filter>
          </defs>
        </svg>
      )}
      {children}
    </div>
  );
}
