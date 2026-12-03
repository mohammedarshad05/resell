import { useId } from "react";
import type { PhoneFinishVariant } from "../models";

interface FinishTheme {
  chassis: string;
  chassisBorder: string;
  island: string;
  screenStart: string;
  screenMid: string;
  screenEnd: string;
  accent: string;
}

const FINISH_THEMES: Record<PhoneFinishVariant, FinishTheme> = {
  violet: {
    chassis: "#ddd4f4",
    chassisBorder: "#bfb2e3",
    island: "#c5b9e8",
    screenStart: "#4c1d95",
    screenMid: "#7c3aed",
    screenEnd: "#1e1b4b",
    accent: "#c4b5fd",
  },
  sky: {
    chassis: "#d3e6f6",
    chassisBorder: "#b3cde6",
    island: "#bdd6ee",
    screenStart: "#0369a1",
    screenMid: "#38bdf8",
    screenEnd: "#0f172a",
    accent: "#bae6fd",
  },
  obsidian: {
    chassis: "#3a4046",
    chassisBorder: "#25292e",
    island: "#2b3036",
    screenStart: "#f97316",
    screenMid: "#0ea5e9",
    screenEnd: "#0f172a",
    accent: "#fb923c",
  },
  mint: {
    chassis: "#d2efe4",
    chassisBorder: "#aed7c7",
    island: "#bde4d5",
    screenStart: "#059669",
    screenMid: "#34d399",
    screenEnd: "#064e3b",
    accent: "#a7f3d0",
  },
  sand: {
    chassis: "#e7dfd3",
    chassisBorder: "#ccc2b2",
    island: "#d8cfc0",
    screenStart: "#d97706",
    screenMid: "#f59e0b",
    screenEnd: "#1c1917",
    accent: "#fde68a",
  },
  cobalt: {
    chassis: "#ccd8f6",
    chassisBorder: "#a8bae6",
    island: "#b7c7ee",
    screenStart: "#1d4ed8",
    screenMid: "#60a5fa",
    screenEnd: "#0f172a",
    accent: "#93c5fd",
  },
};

export default function PhoneModelPlaceholder({
  variant,
  brandId,
  className = "h-24 w-28",
}: {
  variant: PhoneFinishVariant;
  brandId: string;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const theme = FINISH_THEMES[variant];
  const screenGradId = `screen-${uid}`;
  const accentGradId = `accent-${uid}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id={screenGradId} x1="58" y1="12" x2="108" y2="102" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={theme.screenStart} />
          <stop offset="52%" stopColor={theme.screenMid} />
          <stop offset="100%" stopColor={theme.screenEnd} />
        </linearGradient>
        <linearGradient id={accentGradId} x1="60" y1="36" x2="104" y2="96" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={theme.accent} stopOpacity="0.85" />
          <stop offset="100%" stopColor={theme.screenEnd} stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* Back phone chassis */}
      <rect
        x="14"
        y="10"
        width="48"
        height="92"
        rx="8"
        fill={theme.chassis}
        stroke={theme.chassisBorder}
        strokeWidth="1.2"
      />

      {/* Brand-inspired rear camera island */}
      {brandId === "google" ? (
        <g>
          <rect x="14.5" y="21" width="47" height="12" rx="3" fill="#18181b" />
          <circle cx="24" cy="27" r="3.2" fill="#09090b" stroke="#52525b" strokeWidth="0.9" />
          <circle cx="33" cy="27" r="3.2" fill="#09090b" stroke="#52525b" strokeWidth="0.9" />
          <circle cx="51" cy="27" r="1.7" fill="#e4e4e7" />
        </g>
      ) : brandId === "vivo" || brandId === "oppo" || brandId === "oneplus" || brandId === "realme" ? (
        <g>
          <circle cx="38" cy="31" r="11.5" fill="#18181b" stroke={theme.chassisBorder} strokeWidth="1" />
          <circle cx="34" cy="28" r="3.3" fill="#09090b" stroke="#52525b" strokeWidth="0.8" />
          <circle cx="42" cy="28" r="3.3" fill="#09090b" stroke="#52525b" strokeWidth="0.8" />
          <circle cx="38" cy="35.5" r="3.1" fill="#09090b" stroke="#52525b" strokeWidth="0.8" />
          <circle cx="45" cy="23" r="1.3" fill="#e4e4e7" />
        </g>
      ) : (
        <g>
          <rect
            x="19"
            y="15"
            width="21"
            height="23"
            rx="5"
            fill={theme.island}
            stroke={theme.chassisBorder}
            strokeWidth="0.9"
          />
          <circle cx="25" cy="21.5" r="3.5" fill="#18181b" stroke="#52525b" strokeWidth="0.9" />
          <circle cx="25" cy="31.5" r="3.5" fill="#18181b" stroke="#52525b" strokeWidth="0.9" />
          <circle cx="34" cy="26.5" r="3.5" fill="#18181b" stroke="#52525b" strokeWidth="0.9" />
          <circle cx="34.5" cy="19.5" r="1.4" fill="#fafafa" />
        </g>
      )}

      {/* Subtle rear brand emblem */}
      <circle cx="38" cy="59" r="3.5" fill={theme.chassisBorder} opacity="0.65" />

      {/* Front phone bezel */}
      <rect x="57" y="8" width="50" height="96" rx="9" fill="#111827" />
      {/* Front phone display */}
      <rect x="59.5" y="10.5" width="45" height="91" rx="7" fill={`url(#${screenGradId})`} />
      {/* Abstract display light sweep */}
      <path
        d="M59.5 64C72 52 86 44 104.5 34V94.5C104.5 98.37 101.37 101.5 97.5 101.5H66.5C62.63 101.5 59.5 98.37 59.5 94.5V64Z"
        fill={`url(#${accentGradId})`}
      />
      {/* Top camera notch / punch-hole */}
      {brandId === "apple" ? (
        <rect x="75" y="13.5" width="14" height="3.8" rx="1.9" fill="#09090b" />
      ) : (
        <circle cx="82" cy="15.5" r="2" fill="#09090b" />
      )}
    </svg>
  );
}
