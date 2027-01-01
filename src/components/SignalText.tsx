import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import type { Discipline } from "../data/types";

const STAGGER = 16; // ms between letters
const DWELL = 280; // ms the marker stays on a letter, same as --dwell in index.css

export interface Signal {
  text: string; // wrap a word in *asterisks* to keep the marker on it
  tone: Discipline;
}

interface WordData {
  chars: string[];
  keep: boolean;
  tone: Discipline;
  start: number; // position of its first letter in the whole text
}

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function toWords(signals: Signal[]) {
  const words: WordData[] = [];
  let start = 0;
  for (const { text, tone } of signals) {
    for (const raw of text.split(" ")) {
      const chars = [...raw.replaceAll("*", "")];
      words.push({ chars, keep: raw.startsWith("*"), tone, start });
      start += chars.length;
    }
  }
  return { words, last: start - 1 };
}

/** The sweep slows a little in the middle and speeds up at both ends. */
function delayAt(index: number, last: number) {
  const t = last > 0 ? index / last : 0;
  return last * STAGGER * (0.55 * t + (0.45 * Math.acos(1 - 2 * t)) / Math.PI);
}

function Word({ word, last, idle }: { word: WordData; last: number; idle: boolean }) {
  const [replay, setReplay] = useState(0);
  const busyUntil = useRef(0);
  const { chars, keep, tone, start } = word;

  function sweep() {
    const now = performance.now();
    if (!idle || keep || now < busyUntil.current || calm()) return;
    busyUntil.current = now + chars.length * STAGGER + DWELL;
    setReplay((n) => n + 1);
  }

  return (
    <span
      className="signal-word"
      data-tone={tone}
      data-keep={keep || undefined}
      data-replay={(idle && replay > 0) || undefined}
      onPointerEnter={(e) => e.pointerType === "mouse" && sweep()}
    >
      {chars.map((char, i) => {
        const delay = replay ? i * STAGGER : delayAt(start + i, last);
        return (
          <span key={`${replay}-${i}`} className="signal-letter" style={{ "--delay": `${Math.round(delay)}ms` } as CSSProperties}>
            <span>{char}</span>
          </span>
        );
      })}
    </span>
  );
}

/** A marker sweeps over the text letter by letter, then stays on the chosen words. */
export function SignalText({ signals, className = "" }: { signals: Signal[]; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null);
  const [phase, setPhase] = useState<"hidden" | "play" | "idle">(() => (calm() ? "idle" : "hidden"));
  const { words, last } = useMemo(() => toWords(signals), [signals]);

  useEffect(() => {
    if (phase === "hidden") {
      const seen = new IntersectionObserver(([entry]) => entry.isIntersecting && setPhase("play"), { threshold: 0.3 });
      seen.observe(root.current!);
      return () => seen.disconnect();
    }
    if (phase === "play") {
      const timer = setTimeout(() => setPhase("idle"), last * STAGGER + DWELL + 50);
      return () => clearTimeout(timer);
    }
  }, [phase, last]);

  return (
    <p ref={root} className={`signal ${className}`} data-phase={phase}>
      <span className="sr-only">{signals.map((s) => s.text.replaceAll("*", "")).join(" ")}</span>
      <span aria-hidden>
        {words.map((word) => (
          <Word key={word.start} word={word} last={last} idle={phase === "idle"} />
        ))}
      </span>
    </p>
  );
}
