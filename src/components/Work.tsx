import { projects } from "../data/content";
import type { Lens, Project } from "../data/types";
import { Cover } from "./Covers";
import { DisciplineTag, ExternalLink, LensSwitch, SectionTitle } from "./ui";

// Wide, narrow, narrow, wide on desktop; always equal height within a row.
const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7"];

function ProjectCard({ project, span }: { project: Project; span: string }) {
  return (
    <li className={`group ${span}`}>
      <div className="aspect-4/3 overflow-hidden rounded-lg md:aspect-auto md:h-[clamp(20rem,36vw,33rem)]">
        <div className="size-full transition-transform duration-700 ease-out-soft group-hover:scale-[1.03]">
          <Cover name={project.cover} />
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-x-4 gap-y-2 lg:flex-row lg:items-start lg:justify-between">
        <h3 className="text-2xl leading-tight font-semibold tracking-tight">{project.title}</h3>
        <div className="shrink-0 lg:pt-1">
          <DisciplineTag discipline={project.discipline} />
        </div>
      </div>
      <p className="mt-1 max-w-[46ch] text-muted">{project.summary}</p>
      <p className="mt-2 text-sm text-muted">{project.detail}</p>
      {project.link && <ExternalLink href={project.link.href}>{project.link.label}</ExternalLink>}
    </li>
  );
}

export function Work({ lens, onLensChange }: { lens: Lens; onLensChange: (lens: Lens) => void }) {
  const visible = projects.filter((p) => lens === "all" || p.discipline === lens);
  return (
    <section id="work" className="shell section-y">
      <div className="mb-10 flex flex-col items-start justify-between gap-6 md:mb-14 md:flex-row md:items-end">
        <SectionTitle>Selected work</SectionTitle>
        <LensSwitch lens={lens} onChange={onLensChange} label="Filter work" />
      </div>
      <ul className="grid gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-16">
        {visible.map((p, i) => (
          <ProjectCard key={p.slug} project={p} span={spans[i % spans.length]} />
        ))}
      </ul>
    </section>
  );
}
