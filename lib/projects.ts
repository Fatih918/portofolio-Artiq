export type ProjectKind = "Client Project" | "Concept Project";

export type Project = {
  slug: string;
  name: string;
  category: string;
  kind: ProjectKind;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  year: string;
  tone: "lime" | "stone" | "ink";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "northstar-studio",
    name: "Northstar Studio",
    category: "Company Profile",
    kind: "Concept Project",
    summary: "A considered digital presence for a contemporary creative studio.",
    problem: "The concept explores how a service business can communicate its positioning and capabilities with clarity.",
    solution: "An editorial company profile with a clear service hierarchy, project storytelling, and direct inquiry paths.",
    role: "Concept, UI/UX, Frontend",
    year: "2026",
    tone: "lime",
    featured: true,
  },
  {
    slug: "forma-dashboard",
    name: "Forma Dashboard",
    category: "Dashboard & Admin Panel",
    kind: "Concept Project",
    summary: "A focused operational dashboard for a growing business.",
    problem: "Operational information can become difficult to scan when it is spread across disconnected tools.",
    solution: "A structured dashboard concept that brings key metrics, activity, and management actions into one interface.",
    role: "Product concept, UI/UX, Frontend",
    year: "2026",
    tone: "stone",
    featured: true,
  },
  {
    slug: "kinetic-launch",
    name: "Kinetic Launch",
    category: "Landing Page",
    kind: "Concept Project",
    summary: "A product launch experience designed around a single conversion goal.",
    problem: "A campaign needs to explain its value quickly and guide visitors toward one clear action.",
    solution: "A focused landing page with a strong narrative, product highlights, and a concise conversion path.",
    role: "Concept, UI/UX, Frontend",
    year: "2026",
    tone: "ink",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}