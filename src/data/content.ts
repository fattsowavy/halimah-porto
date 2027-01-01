// All site content lives here, taken from the CV.
import goldMedal from "../assets/gold-medal.webp";
import mobility from "../assets/mobility.webp";
import studentCouncil from "../assets/student-council.webp";
import type { Milestone, Project, Publication } from "./types";

export const profile = {
  firstName: "Sitti",
  lastName: "Nurhalimah",
  bio: "I'm an Informatics Engineering student in Makassar. I design interfaces, build websites, and research how AI can find defects in steel.",
  email: "halimahdrr160@gmail.com",
  // File names in /public. With two or more, clicking the portrait flips to the next one.
  portraits: ["nurhalimah2.png"] as string[],
  socials: [{ label: "GitHub", href: "https://github.com/stnurhalimaa" }],
};

export const about = {
  paragraphs: [
    "I study Informatics Engineering at Universitas Muslim Indonesia and assist at its Integrated Laboratory, ICLabs. Some days that means designing a screen, other days it means guiding students through their first lines of code.",
    "My research on steel surface defects started in Makassar, was published in a journal, and continued at UTeM in Malaysia. I adapt quickly, enjoy working with people, and am used to leading a team.",
  ],
  facts: [
    { label: "Based in", value: "Makassar, South Sulawesi" },
    { label: "GPA", value: "3.86, through semester 6" },
    { label: "Languages", value: "Indonesian (native), English (B2)" },
    { label: "Office tools", value: "Excel, Word, PowerPoint, Google Sheets" },
  ],
};

export const projects: Project[] = [
  {
    slug: "iclabs-room-booking",
    title: "ICLabs room booking",
    summary: "A website for reserving laboratory rooms, designed and built with fellow lab assistants.",
    discipline: "design",
    detail: "UI design, web development",
    cover: "iclabs",
    link: { label: "Visit site", href: "https://iclabs.fikom.umi.ac.id/peminjaman-ruangan" },
  },
  {
    slug: "steel-defect-detection",
    title: "Steel defect detection",
    summary: "Improving how Faster R-CNN finds low-contrast defects on steel surfaces.",
    discipline: "research",
    detail: "Object detection, image processing",
    cover: "steel",
    link: { label: "Read paper", href: "https://doi.org/10.17977/um018v8i12025p133-144" },
  },
  {
    slug: "split-bill",
    title: "Split Bill",
    summary: "A mobile prototype that records shared costs and works out who owes whom, synced across devices.",
    discipline: "design",
    detail: "UI design, React Native, Firebase",
    cover: "splitBill",
  },
  {
    slug: "student-attendance",
    title: "Student attendance",
    summary: "A class attendance website for admins, lecturers and students, synced with Google Sheets.",
    discipline: "design",
    detail: "UI design, web app",
    cover: "attendance",
    link: { label: "Visit site", href: "https://project-absensi-mahasiswa.netlify.app" },
  },
  {
    slug: "ppsbr-makkareso",
    title: "PPSBR Makkareso",
    summary: "A website for a training centre in Maros, with its profile, four skills courses and online learning modules.",
    discipline: "design",
    detail: "React, team project for a software engineering course",
    cover: "ppsbr",
    link: { label: "Visit site", href: "https://ppsbr-makareso.vercel.app/" },
  },
  {
    slug: "utem-model-comparison",
    title: "Comparing models at UTeM",
    summary: "Testing several model configurations for steel surface defects and presenting the results.",
    discipline: "research",
    detail: "Research collaboration, Malaysia",
    cover: "compare",
  },
];

export const publications: Publication[] = [
  {
    title:
      "Feature Engineering and Anchor Optimization for Enhancing Faster R-CNN Detection of Low-Contrast Steel Surface Defects",
    venue: "Knowledge Engineering and Data Science, Vol. 8 No. 1, 2025, pp. 133–144",
    role: "Second author, with Herdianti Darwis and Huzain Azis",
    summary:
      "Some steel defects are hard to see because they look like the surface around them. This study improves the image before detection, by reducing noise and raising local contrast, and adjusts the anchors to irregular defect shapes. On the NEU-DET dataset the model reached 72.32% mAP@50.",
    link: { label: "Read the paper", href: "https://doi.org/10.17977/um018v8i12025p133-144" },
  },
  {
    title: "International Conference on Artificial Intelligence and Cyber Security",
    venue: "14–15 September 2026",
    role: "First author and presenter, paper accepted",
    summary: "An accepted conference paper, written as first author and presenter.",
  },
];

export const milestones: Milestone[] = [
  {
    mark: "2020",
    period: "2020 to 2023",
    title: "High school, science track",
    place: "SMA Negeri 1 Makassar",
    text: "Deputy head of a student council section, and chair of the committee for a school-wide quiz competition.",
    tone: "neutral",
    art: "school",
    photo: {
      src: studentCouncil,
      alt: "Student council members in red blazers, group portrait for the 2021 to 2022 term",
      position: "50% 0%",
    },
  },
  {
    mark: "2023",
    period: "2023 to now",
    title: "Bachelor's in Informatics Engineering",
    place: "Universitas Muslim Indonesia, Makassar",
    text: "GPA of 3.86 through semester 6.",
    tone: "neutral",
    art: "degree",
  },
  {
    mark: "Jan 2025",
    period: "January 2025 to now",
    title: "Laboratory assistant",
    place: "ICLabs, Faculty of Computer Science, UMI",
    text: "Guides practical classes in graphic design, programming, algorithms and databases. Co-designed and built the lab's room booking website.",
    tone: "design",
    art: "lab",
  },
  {
    mark: "2025",
    period: "2025",
    title: "First journal publication",
    place: "Knowledge Engineering and Data Science",
    text: "Second author of a paper on detecting low-contrast steel surface defects.",
    tone: "research",
    art: "paper",
  },
  {
    mark: "2025",
    period: "2025",
    title: "Gold medal, national essay competition",
    place: "Ignite Future Fest, University of Mataram",
    text: "Awarded at the competition held by the Faculty of Agriculture.",
    tone: "neutral",
    art: "medal",
    photo: {
      src: goldMedal,
      alt: "Sitti Nurhalimah holding a gold medal and the Ignite Future Fest 2025 award certificate",
      position: "30% 25%",
    },
  },
  {
    mark: "May 2026",
    period: "May to August 2026",
    title: "Research mobility student",
    place: "Universiti Teknikal Malaysia Melaka (UTeM)",
    text: "Researched steel defect detection at the Faculty of Artificial Intelligence and Cyber Security, supervised by Prof. Dr. Azah Kamilah Muda.",
    tone: "research",
    art: "mobility",
    photo: {
      src: mobility,
      alt: "Sitti Nurhalimah, right, with two fellow students and a lecturer, holding mobility program certificates at UTeM",
      position: "100% 30%",
    },
  },
  {
    mark: "Sep 2026",
    period: "September 2026",
    title: "First author and presenter",
    place: "International Conference on Artificial Intelligence and Cyber Security",
    text: "Paper accepted for the conference on 14 and 15 September.",
    tone: "research",
    art: "talk",
  },
  {
    mark: "Now",
    period: "September 2026 to now",
    title: "Social media content designer",
    place: "BJ Lumière Laundry",
    text: "Designs Instagram content that promotes the laundry business.",
    tone: "design",
    art: "content",
  },
];
