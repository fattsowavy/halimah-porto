import type { ReactNode } from "react";
import type { Discipline, Lens } from "../data/types";

export function DisciplineTag({ discipline }: { discipline: Discipline }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium">
      <span aria-hidden className={`size-2.5 ${discipline === "design" ? "bg-design" : "rounded-full bg-research"}`} />
      {discipline === "design" ? "Design" : "Research"}
    </span>
  );
}

export function SectionTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`text-section leading-none font-semibold tracking-[-0.04em] ${className}`}>{children}</h2>
  );
}

const lenses: { value: Lens; label: string; active: string }[] = [
  { value: "all", label: "All", active: "bg-ink text-paper" },
  { value: "design", label: "Design", active: "bg-design text-ink" },
  { value: "research", label: "Research", active: "bg-research text-white" },
];

interface LensSwitchProps {
  lens: Lens;
  onChange: (lens: Lens) => void;
  label: string;
}

export function LensSwitch({ lens, onChange, label }: LensSwitchProps) {
  return (
    <div role="group" aria-label={label} className="inline-flex rounded-full border border-line bg-surface p-1">
      {lenses.map(({ value, label: text, active }) => (
        <button
          key={value}
          type="button"
          aria-pressed={lens === value}
          onClick={() => onChange(value)}
          className={`min-h-11 rounded-full px-5 font-medium transition-colors duration-200 ${
            lens === value ? active : "text-muted hover:text-ink"
          }`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center gap-2 font-medium underline decoration-2 underline-offset-4 transition-colors hover:text-research"
    >
      {children}
      <span className="sr-only">(opens in a new tab)</span>
      <svg aria-hidden viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 10 10 2M4 2h6v6" />
      </svg>
    </a>
  );
}
