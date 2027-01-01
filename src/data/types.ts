export type Discipline = "design" | "research";
export type Lens = "all" | Discipline;
export type CoverName = "iclabs" | "attendance" | "splitBill" | "ppsbr" | "steel" | "compare";

export interface Project {
  slug: string;
  title: string;
  summary: string;
  discipline: Discipline;
  detail: string;
  cover: CoverName;
  link?: { label: string; href: string };
}

export interface Publication {
  title: string;
  venue: string;
  role: string;
  summary: string;
  link?: { label: string; href: string };
}

export type MilestoneArt = "school" | "degree" | "lab" | "paper" | "medal" | "mobility" | "talk" | "content";

export interface Milestone {
  mark: string; // short label on the ruler
  period: string;
  title: string;
  place: string;
  text: string;
  tone: Discipline | "neutral";
  art: MilestoneArt;
  photo?: { src: string; alt: string; position: string }; // replaces the drawing; position keeps faces in the crop
}
