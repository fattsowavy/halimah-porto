import { useEffect, useRef, type CSSProperties } from "react";
import { milestones } from "../data/content";
import { MilestoneArt } from "./MilestoneArt";
import { SectionTitle } from "./ui";

const COUNT = milestones.length;
const SCROLL_PER_CARD = 50; // svh
const RULER_STEP = 112; // px between labels
const HOLD = 0.24; // share of each step where the open card rests

const tones = {
  design: "bg-design text-ink",
  research: "bg-research text-white",
  neutral: "bg-paper text-ink",
};

const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

/** Turns scroll progress into a card position that pauses on every card. */
function withRests(progress: number) {
  const card = Math.floor(progress);
  return card + smooth(clamp((progress - card - HOLD) / (1 - HOLD * 2)));
}

function sizesFor(width: number) {
  return width < 640
    ? { open: Math.min(420, width - 84), shut: 26, gap: 6 }
    : { open: Math.min(576, width - 260), shut: 68, gap: 12 };
}

export function Experience() {
  const section = useRef<HTMLElement>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const labels = useRef<(HTMLButtonElement | null)[]>([]);
  const ruler = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = section.current!;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let shown = 0;
    let frame = 0;
    let last = 0;

    function target() {
      const box = root.getBoundingClientRect();
      const travel = box.height - window.innerHeight;
      const progress = travel > 0 ? clamp(-box.top / travel) * (COUNT - 1) : 0;
      return calm.matches ? Math.round(progress) : withRests(progress);
    }

    function paint(focus: number) {
      const { open, shut, gap } = sizesFor(root.clientWidth);
      root.style.setProperty("--open", `${open}px`);

      const openness = milestones.map((_, i) => smooth(1 - clamp(Math.abs(i - focus))));
      const widths = openness.map((o) => shut + (open - shut) * o);
      const centers: number[] = [];
      widths.reduce((x, w, i) => {
        centers[i] = x + w / 2;
        return x + w + gap;
      }, 0);
      const from = Math.floor(focus);
      const to = Math.min(COUNT - 1, from + 1);
      const middle = centers[from] + (centers[to] - centers[from]) * (focus - from);

      cards.current.forEach((card, i) => {
        if (!card) return;
        card.style.width = `${widths[i]}px`;
        card.style.transform = `translate3d(${centers[i] - widths[i] / 2 - middle}px, 0, 0)`;
        card.style.setProperty("--show", String(clamp(openness[i] * 1.8 - 0.8)));
        card.style.setProperty("--dim", String((1 - openness[i]) * 0.5));
      });

      ruler.current!.style.transform = `translate3d(${-focus * RULER_STEP}px, 0, 0)`;
      const active = Math.round(focus);
      labels.current.forEach((label, i) => {
        if (i === active) label?.setAttribute("aria-current", "step");
        else label?.removeAttribute("aria-current");
      });
    }

    function tick(now: number) {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      const goal = target();
      shown += (goal - shown) * (calm.matches ? 1 : 1 - Math.exp(-dt * 12));
      const settled = Math.abs(goal - shown) < 0.0005;
      if (settled) shown = goal;
      paint(shown);
      last = settled ? 0 : now;
      frame = settled ? 0 : requestAnimationFrame(tick);
    }

    const wake = () => {
      frame ||= requestAnimationFrame(tick);
    };

    shown = target();
    paint(shown);
    const resize = new ResizeObserver(() => paint(shown));
    resize.observe(root);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, []);

  function goTo(index: number) {
    const box = section.current!.getBoundingClientRect();
    const travel = box.height - window.innerHeight;
    window.scrollTo({ top: window.scrollY + box.top + (travel * index) / (COUNT - 1) });
  }

  return (
    <section
      ref={section}
      id="experience"
      className="relative -scroll-mt-24 bg-ink text-paper"
      style={{ height: `calc(100svh + ${(COUNT - 1) * SCROLL_PER_CARD}svh)` }}
    >
      <div className="sticky top-0 flex h-svh min-h-[34rem] flex-col justify-center gap-7 overflow-hidden pt-20">
        <div className="shell">
          <SectionTitle>Experience</SectionTitle>
        </div>

        <ol className="relative h-[clamp(20rem,calc(100svh-19rem),29rem)]">
          {milestones.map((m, i) => (
            <li
              key={`${m.period}-${m.title}`}
              ref={(el) => void (cards.current[i] = el)}
              onClick={() => goTo(i)}
              className={`absolute top-0 left-1/2 h-full cursor-pointer overflow-hidden rounded-[1.25rem] ${tones[m.tone]}`}
              style={{ "--show": i ? 0 : 1, "--dim": i ? 0.5 : 0 } as CSSProperties}
            >
              <div className="absolute inset-y-0 left-1/2 flex w-(--open) -translate-x-1/2 flex-col">
                {m.photo ? (
                  <img
                    src={m.photo.src}
                    alt={m.photo.alt}
                    className="min-h-0 w-full flex-1 object-cover"
                    style={{ objectPosition: m.photo.position }}
                  />
                ) : (
                  <div className="min-h-0 flex-1 pt-5">
                    <MilestoneArt name={m.art} />
                  </div>
                )}
                <div
                  className="p-5 md:p-7"
                  style={{ opacity: "var(--show)", transform: "translateY(calc((1 - var(--show)) * 1.5rem))" }}
                >
                  <p className="font-medium">{m.period}</p>
                  <h3 className="mt-1 text-2xl leading-tight font-semibold tracking-tight md:text-[2rem]">{m.title}</h3>
                  <p className="mt-2 leading-snug font-medium">{m.place}</p>
                  <p className="mt-2 max-w-[52ch] text-base leading-snug md:text-[1.0625rem]">{m.text}</p>
                </div>
              </div>
              <span aria-hidden className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: "var(--dim)" }} />
            </li>
          ))}
        </ol>

        <nav aria-label="Experience timeline" className="relative h-14 border-t border-paper/25">
          <span aria-hidden className="absolute top-0 left-1/2 z-10 h-5 w-0.5 -translate-x-1/2 bg-paper" />
          <div ref={ruler} className="absolute top-0 left-1/2 h-full">
            <span
              aria-hidden
              className="absolute top-0 -left-[1400px] h-2 w-[4200px] opacity-30"
              style={{ backgroundImage: "linear-gradient(90deg, currentColor 1px, transparent 1px)", backgroundSize: `${RULER_STEP / 4}px 100%` }}
            />
            {milestones.map((m, i) => (
              <button
                key={`${m.period}-${m.title}`}
                ref={(el) => void (labels.current[i] = el)}
                type="button"
                aria-label={`${m.period}: ${m.title}`}
                onClick={() => goTo(i)}
                className="absolute top-3 h-11 -translate-x-1/2 text-sm whitespace-nowrap text-paper/65 transition-colors hover:text-paper aria-[current]:font-semibold aria-[current]:text-paper"
                style={{ left: i * RULER_STEP, width: RULER_STEP }}
              >
                {m.mark}
              </button>
            ))}
          </div>
        </nav>
      </div>
    </section>
  );
}
