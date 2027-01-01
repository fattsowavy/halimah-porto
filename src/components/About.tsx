import { about } from "../data/content";
import { SectionTitle } from "./ui";

export function About() {
  return (
    <section id="about" className="shell section-y grid gap-14 border-t border-line md:grid-cols-12 md:gap-6">
      <div className="md:col-span-6">
        <SectionTitle>About</SectionTitle>
        <div className="mt-8 max-w-[52ch] space-y-5 text-xl leading-relaxed">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
      <dl className="self-end border-t border-ink md:col-span-5 md:col-start-8">
        {about.facts.map((f) => (
          <div key={f.label} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-4">
            <dt className="text-muted">{f.label}</dt>
            <dd className="font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
