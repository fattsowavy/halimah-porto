import { publications } from "../data/content";
import { ExternalLink, SectionTitle } from "./ui";

export function Research() {
  return (
    <section id="research" className="border-y border-line bg-surface">
      <div className="shell section-y grid gap-10 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-32">
            <SectionTitle>Research</SectionTitle>
            <p className="mt-5 max-w-[34ch] text-muted">
              Object detection and image processing for steel surfaces. Open one to read more.
            </p>
          </div>
        </div>
        <ul className="border-t border-ink md:col-span-8">
          {publications.map((p) => (
            <li key={p.title} className="border-b border-line">
              <details className="group">
                <summary className="flex list-none items-start gap-5 py-7">
                  <div className="flex-1">
                    <h3 className="text-2xl leading-tight font-semibold tracking-tight transition-colors group-hover:text-research md:text-3xl">
                      {p.title}
                    </h3>
                    <p className="mt-3">{p.role}</p>
                    <p className="text-muted">{p.venue}</p>
                  </div>
                  <span aria-hidden className="relative mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-line transition-transform duration-300 group-open:rotate-45 group-open:border-research group-open:text-research">
                    <span className="absolute h-0.5 w-3.5 bg-current" />
                    <span className="absolute h-3.5 w-0.5 bg-current" />
                  </span>
                </summary>
                <div className="max-w-[60ch] pr-14 pb-8">
                  <p>{p.summary}</p>
                  {p.link && <ExternalLink href={p.link.href}>{p.link.label}</ExternalLink>}
                </div>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
