import type { CSSProperties } from "react";

// Decorative floating glass shapes (cube, pyramid, triangle ring).
// Gradients live once in <GlassDefs />, rendered by the root layout.

type Kind = "cube" | "pyramid" | "ring";

export function GlassDefs() {
  return (
    <svg aria-hidden focusable="false" width="0" height="0" className="absolute">
      <defs>
        <linearGradient id="gs-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecfeff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#67e8f9" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="gs-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22d3ee" stopOpacity="0.3" />
          <stop offset="1" stopColor="#0e7490" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="gs-right" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a5f3fc" stopOpacity="0.2" />
          <stop offset="1" stopColor="#164e63" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="gs-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ecfeff" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#67e8f9" stopOpacity="0.35" />
          <stop offset="1" stopColor="#ecfeff" stopOpacity="0.7" />
        </linearGradient>
        <linearGradient id="gs-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a5f3fc" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#22d3ee" stopOpacity="0.14" />
          <stop offset="1" stopColor="#67e8f9" stopOpacity="0.4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Cube() {
  return (
    <>
      <path d="M50 6 L90 28 L50 50 L10 28 Z" fill="url(#gs-top)" />
      <path d="M10 28 L50 50 L50 96 L10 74 Z" fill="url(#gs-left)" />
      <path d="M90 28 L50 50 L50 96 L90 74 Z" fill="url(#gs-right)" />
      <path
        d="M50 6 L90 28 L90 74 L50 96 L10 74 L10 28 Z M10 28 L50 50 L90 28 M50 50 L50 96"
        fill="none"
        stroke="url(#gs-edge)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M19 29 L50 12 L80 28" fill="none" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
    </>
  );
}

function Pyramid() {
  return (
    <>
      <path d="M50 6 L8 78 L56 96 Z" fill="url(#gs-left)" />
      <path d="M50 6 L56 96 L94 72 Z" fill="url(#gs-right)" />
      <path d="M8 78 L94 72" fill="none" stroke="#a5f3fc" strokeOpacity="0.22" strokeWidth="1" strokeDasharray="3 3" />
      <path
        d="M50 6 L8 78 L56 96 L94 72 Z M50 6 L56 96"
        fill="none"
        stroke="url(#gs-edge)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M46 16 L18 66" fill="none" stroke="#fff" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" />
    </>
  );
}

function Ring() {
  return (
    <>
      <path d="M50 12 L88 80 L12 80 Z" fill="none" stroke="url(#gs-ring)" strokeWidth="9" strokeLinejoin="round" />
      <path d="M50 12 L88 80 L12 80 Z" fill="none" stroke="#ecfeff" strokeOpacity="0.55" strokeWidth="1" strokeLinejoin="round" />
    </>
  );
}

export default function GlassShape({
  kind,
  className = "",
  rotate = 0,
  duration = 10,
  delay = 0,
}: {
  kind: Kind;
  className?: string;
  rotate?: number;
  duration?: number;
  delay?: number;
}) {
  const style = { "--r": `${rotate}deg`, "--dur": `${duration}s`, "--delay": `${delay}s` } as CSSProperties;
  return (
    <div aria-hidden className={`pointer-events-none absolute float ${className}`} style={style}>
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible drop-shadow-[0_0_18px_rgba(34,211,238,0.35)]">
        {kind === "cube" ? <Cube /> : kind === "pyramid" ? <Pyramid /> : <Ring />}
      </svg>
    </div>
  );
}
