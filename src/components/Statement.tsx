import { SignalText, type Signal } from "./SignalText";

const signals: Signal[] = [
  { text: "Good *design* asks what people need.", tone: "design" },
  { text: "Good *research* checks whether we got it right.", tone: "research" },
];

export function Statement() {
  return (
    <section aria-label="Approach" className="bg-ink text-paper">
      <div className="shell section-y">
        <SignalText
          signals={signals}
          className="max-w-[22ch] font-display text-[clamp(2.25rem,6vw,5.5rem)] leading-[1.14] font-semibold tracking-[-0.04em]"
        />
      </div>
    </section>
  );
}
