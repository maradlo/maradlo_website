import React from "react";
import { cn } from "../lib/utils";

// The Maradlo mark: an "m" with a smile on a blue tile. Same drawing as public/favicon.svg.
export const LogoMark = ({ size = 28, className = "" }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    aria-hidden="true"
    className={cn("shrink-0", className)}
  >
    <rect width="32" height="32" rx="7.5" fill="#2968A3" />
    <path
      d="M10 17V12a3 3 0 0 1 6 0v5M16 12a3 3 0 0 1 6 0v5M11 21q5 4 10 0"
      fill="none"
      stroke="#fff"
      strokeWidth="2.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Logo = ({ className = "", size = 28 }) => (
  <span className={cn("inline-flex items-center gap-2.5", className)}>
    <LogoMark size={size} />
    <span className="text-[19px] font-semibold leading-none tracking-[-0.01em]">Maradlo</span>
  </span>
);

export default Logo;
