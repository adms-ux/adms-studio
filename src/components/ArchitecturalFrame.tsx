"use client";

import type { CSSProperties, RefObject } from "react";

interface ArchitecturalFrameProps {
  frameRef: RefObject<HTMLDivElement | null>;
}

function CornerStar({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 0.5L9.45 6.05L15.5 8L9.45 9.95L8 15.5L6.55 9.95L0.5 8L6.55 6.05L8 0.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ArchitecturalFrame({ frameRef }: ArchitecturalFrameProps) {
  const initialStyle = {
    "--frame-pad-x": "0px",
    "--frame-pad-y": "0px",
    "--star-rot": "0deg",
    "--frame-alpha": "0.16",
  } as CSSProperties;

  return (
    <div
      ref={frameRef}
      aria-hidden="true"
      style={initialStyle}
      className="pointer-events-none fixed inset-3 z-30 sm:inset-5"
    >
      <div
        className="relative h-full w-full will-change-transform"
        style={{
          paddingLeft: "var(--frame-pad-x)",
          paddingRight: "var(--frame-pad-x)",
          paddingTop: "var(--frame-pad-y)",
          paddingBottom: "var(--frame-pad-y)",
        }}
      >
        <div className="relative h-full w-full">
          {/* Four 1px architectural perimeter hairlines */}
          <span
            className="absolute inset-x-0 top-0 h-px bg-[#F8F9FA]"
            style={{ opacity: "var(--frame-alpha)" }}
          />
          <span
            className="absolute inset-x-0 bottom-0 h-px bg-[#F8F9FA]"
            style={{ opacity: "var(--frame-alpha)" }}
          />
          <span
            className="absolute inset-y-0 left-0 w-px bg-[#F8F9FA]"
            style={{ opacity: "var(--frame-alpha)" }}
          />
          <span
            className="absolute inset-y-0 right-0 w-px bg-[#F8F9FA]"
            style={{ opacity: "var(--frame-alpha)" }}
          />

          {/* Four minimalist corner stars echoing Logo B */}
          <span
            className="absolute -top-[6px] -left-[6px] text-[#F8F9FA]/75"
            style={{ transform: "rotate(var(--star-rot))" }}
          >
            <CornerStar className="h-3 w-3" />
          </span>
          <span
            className="absolute -top-[6px] -right-[6px] text-[#D4A438]/85"
            style={{ transform: "rotate(calc(var(--star-rot) * -1))" }}
          >
            <CornerStar className="h-3 w-3" />
          </span>
          <span
            className="absolute -bottom-[6px] -left-[6px] text-[#D4A438]/85"
            style={{ transform: "rotate(calc(var(--star-rot) * -1))" }}
          >
            <CornerStar className="h-3 w-3" />
          </span>
          <span
            className="absolute -bottom-[6px] -right-[6px] text-[#F8F9FA]/75"
            style={{ transform: "rotate(var(--star-rot))" }}
          >
            <CornerStar className="h-3 w-3" />
          </span>
        </div>
      </div>
    </div>
  );
}
