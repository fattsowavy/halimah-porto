import { useEffect, useRef, useState } from "react";
import { profile } from "../data/content";
import type { Lens } from "../data/types";
import { createRibbonScene, type RibbonLook, type RibbonScene } from "./ribbonScene";

const DESIGN = { text: "UI/UX DESIGNER", color: "#FF5C8A", ink: "#16201C" };
const RESEARCH = { text: "AI/ML RESEARCHER", color: "#2F5BFF", ink: "#FFFFFF" };

// One ribbon, two sides: design on the outside, research on the inside.
const looks: Record<Lens, RibbonLook> = {
  all: { front: DESIGN, back: RESEARCH },
  design: { front: DESIGN, back: { ...DESIGN, color: "#FFE3EB" } },
  research: { front: RESEARCH, back: { ...RESEARCH, color: "#E1E8FF", ink: "#16201C" } },
};

const name = `${profile.firstName} ${profile.lastName}`;

export function PortraitRibbon({ lens, className = "" }: { lens: Lens; className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<RibbonScene | null>(null);
  const initialLens = useRef(lens);
  const pressX = useRef(0);
  const [unsupported, setUnsupported] = useState(false);
  const canFlip = profile.portraits.length > 1 && !unsupported;

  useEffect(() => {
    scene.current = createRibbonScene(host.current!, profile.portraits, looks[initialLens.current]);
    setUnsupported(!scene.current);
    return () => scene.current?.destroy();
  }, []);

  useEffect(() => {
    initialLens.current = lens;
    scene.current?.setLook(looks[lens]);
  }, [lens]);

  return (
    <div className={`relative touch-pan-y select-none ${canFlip ? "" : "cursor-grab active:cursor-grabbing"} ${className}`}>
      <div ref={host} role="img" aria-label={`Portrait of ${name}`} className="absolute inset-0">
        {unsupported && profile.portraits[0] && (
          <img src={profile.portraits[0]} alt="" className="size-full object-contain" />
        )}
      </div>
      {canFlip && (
        <button
          type="button"
          aria-label="Show the next portrait"
          onPointerDown={(e) => (pressX.current = e.clientX)}
          onClick={(e) => {
            const dragged = e.detail > 0 && Math.abs(e.clientX - pressX.current) > 6;
            if (!dragged) scene.current?.flip();
          }}
          className="absolute inset-0"
        />
      )}
    </div>
  );
}
