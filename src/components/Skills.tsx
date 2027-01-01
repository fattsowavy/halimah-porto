import type { ReactNode } from "react";
import { SectionTitle } from "./ui";

interface CellProps {
  title: string;
  text: string;
  className: string;
  children: ReactNode;
}

function Cell({ title, text, className, children }: CellProps) {
  return (
    <li className={`flex flex-col justify-between overflow-hidden rounded-[1.25rem] ${className}`}>
      <div className="grid h-48 place-items-center px-6 pt-6">{children}</div>
      <div className="p-6">
        <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-1 max-w-[42ch] opacity-80">{text}</p>
      </div>
    </li>
  );
}

const certificates = [
  { name: "Junior Web Developer", issuer: "LSP BPPTIK" },
  { name: "Fundamentals of Deep Learning", issuer: "NVIDIA" },
];

export function Skills() {
  return (
    <section id="skills" className="shell section-y">
      <SectionTitle className="mb-10 max-w-[14ch] md:mb-14">What I work with</SectionTitle>
      <ul className="grid gap-4 md:grid-cols-6">
        <Cell title="UI/UX design" text="Interfaces and prototypes in Figma." className="bg-design md:col-span-2">
          <svg aria-hidden viewBox="0 0 220 130" className="h-full max-w-full">
            <rect x="10" y="10" width="90" height="110" rx="12" fill="#16201C" />
            <rect x="112" y="10" width="98" height="49" rx="12" fill="#fff" />
            <rect x="112" y="71" width="43" height="49" rx="12" fill="#fff" opacity=".55" />
            <circle cx="186" cy="95.500" r="24" fill="#16201C" />
          </svg>
        </Cell>
        <Cell title="Graphic and social content" text="Designs in Canva, video editing in CapCut." className="border border-line bg-surface md:col-span-2">
          <svg aria-hidden viewBox="0 0 220 130" className="h-full max-w-full">
            {["#FFE3EB", "#16201C", "#FF5C8A", "#FF5C8A", "#FFE3EB", "#16201C"].map((fill, i) => (
              <rect key={i} x={22 + (i % 3) * 61} y={6 + Math.floor(i / 3) * 61} width="54" height="54" rx="10" fill={fill} />
            ))}
          </svg>
        </Cell>
        <Cell title="Web and mobile" text="Projects with Laravel, React, React Native and Firebase, plus basic C++." className="border border-line bg-surface md:col-span-2">
          <svg aria-hidden viewBox="0 0 220 130" className="h-full max-w-full" fill="none">
            <rect x="12" y="20" width="58" height="90" rx="10" fill="#F4F6F3" stroke="#D9DFDA" />
            <rect x="150" y="20" width="58" height="90" rx="10" fill="#F4F6F3" stroke="#D9DFDA" />
            <rect x="22" y="82" width="38" height="16" rx="8" fill="#FF5C8A" />
            <path d="M60 90C105 90 105 44 145 44" stroke="#FF5C8A" strokeWidth="2.500" />
            <path d="m138 37 9 7-9 7" stroke="#FF5C8A" strokeWidth="2.500" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Cell>
        <Cell title="AI research" text="Object detection, image processing and model evaluation." className="bg-research text-white md:col-span-3">
          <svg aria-hidden viewBox="0 0 340 140" className="h-full max-w-full" fill="none">
            <path d="M20 10v115h305" stroke="#fff" strokeOpacity=".4" />
            <path d="M20 20C70 95 130 106 325 112" stroke="#fff" strokeWidth="3" />
            <path d="M20 32C80 84 140 92 325 82" stroke="#fff" strokeWidth="3" strokeDasharray="6 7" />
          </svg>
        </Cell>
        <Cell title="Certificates" text="Both earned in 2025." className="bg-ink text-paper md:col-span-3">
          <ul className="w-full self-end">
            {certificates.map((c) => (
              <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-paper/25 py-3">
                <span className="font-display text-xl font-semibold tracking-tight">{c.name}</span>
                <span className="opacity-80">{c.issuer}</span>
              </li>
            ))}
          </ul>
        </Cell>
      </ul>
    </section>
  );
}
