import { profile } from "../data/content";
import type { Lens } from "../data/types";
import { PortraitRibbon } from "./PortraitRibbon";
import { LensSwitch } from "./ui";

export function Hero({ lens, onLensChange }: { lens: Lens; onLensChange: (lens: Lens) => void }) {
  return (
    <section
      id="top"
      className="shell grid items-center gap-y-6 pt-10 pb-12 lg:min-h-[min(calc(100svh-5rem),54rem)] lg:grid-cols-12 lg:gap-x-6 lg:py-8"
    >
      <h1 className="text-name leading-[0.88] font-bold tracking-[-0.05em] uppercase lg:col-span-6 lg:self-end">
        <span className="block">{profile.firstName}</span> <span className="block">{profile.lastName}</span>
      </h1>
      <PortraitRibbon
        lens={lens}
        className="-mx-5 h-[min(105vw,38rem)] md:-mx-8 lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1 lg:mx-0 lg:h-[min(calc(100svh-9rem),44rem)]"
      />
      <div className="flex flex-col items-start gap-8 lg:col-span-6 lg:self-start lg:pt-4">
        <p className="max-w-[34ch] text-xl leading-snug md:text-2xl">{profile.bio}</p>
        <LensSwitch lens={lens} onChange={onLensChange} label="View the portfolio through" />
      </div>
    </section>
  );
}
