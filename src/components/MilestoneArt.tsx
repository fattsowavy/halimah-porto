import type { ReactNode } from "react";
import type { MilestoneArt as ArtName } from "../data/types";

// Simple line-and-shape drawings in currentColor, centred so they still read when a card is narrow.
const art: Record<ArtName, ReactNode> = {
  school: (
    <>
      {[150, 110, 70, 30].map((r, i) => (
        <path key={r} d={`M${288 - r} 210v-60a${r} ${r} 0 0 1 ${r * 2} 0v60`} opacity={0.25 + i * 0.25} />
      ))}
    </>
  ),
  degree: (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={126 + i * 56} y={180 - i * 28} width="44" height={30 + i * 28} rx="6" fill="currentColor" stroke="none" opacity={0.2 + i * 0.16} />
      ))}
    </>
  ),
  lab: (
    <>
      <rect x="148" y="30" width="280" height="180" rx="16" />
      <path d="M148 68h280" />
      <rect x="172" y="92" width="100" height="94" rx="8" fill="currentColor" stroke="none" />
      <path d="M296 104h108M296 138h108M296 172h64" />
    </>
  ),
  paper: (
    <>
      <path d="M150 60c60 40 90-30 150 10s70 0 126 20M150 130c50-30 100 30 150 0s80 20 126-4M150 186c60 20 90-26 140-6s90-10 136 6" opacity=".45" />
      <rect x="200" y="44" width="92" height="66" fill="none" strokeWidth="5" />
      <rect x="318" y="112" width="72" height="84" fill="none" strokeWidth="5" />
    </>
  ),
  medal: (
    <>
      <path d="M244 20l44 76 44-76" />
      <circle cx="288" cy="146" r="62" />
      <circle cx="288" cy="146" r="40" fill="currentColor" stroke="none" />
    </>
  ),
  mobility: (
    <>
      <path d="M130 176C200 20 376 20 446 110" strokeDasharray="2 13" strokeWidth="5" />
      <circle cx="130" cy="176" r="16" fill="currentColor" stroke="none" />
      <circle cx="446" cy="110" r="30" />
      <circle cx="446" cy="110" r="10" fill="currentColor" stroke="none" />
      <path d="M272 42l34 14-30 20 6-17z" fill="currentColor" stroke="none" />
    </>
  ),
  talk: (
    <>
      <circle cx="288" cy="170" r="22" fill="currentColor" stroke="none" />
      {[60, 98, 136].map((r, i) => (
        <path key={r} d={`M${288 - r} 170a${r} ${r} 0 0 1 ${r * 2} 0`} opacity={1 - i * 0.27} />
      ))}
    </>
  ),
  content: (
    <>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={186 + (i % 3) * 70} y={42 + Math.floor(i / 3) * 78} width="60" height="68" rx="10" fill={i % 2 ? "none" : "currentColor"} />
      ))}
    </>
  ),
};

export function MilestoneArt({ name }: { name: ArtName }) {
  return (
    <svg viewBox="108 8 360 212" aria-hidden className="size-full" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      {art[name]}
    </svg>
  );
}
