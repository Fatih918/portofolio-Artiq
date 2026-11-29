export type ProjectKind = "Proyek Klien" | "Proyek Konsep";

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
  tone: "blueprint" | "stone" | "ink";
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "northstar-studio",
    name: "Northstar Studio",
    category: "Profil Perusahaan",
    kind: "Proyek Konsep",
    summary: "Website profil yang dirancang untuk studio kreatif modern.",
    problem: "Konsep ini mengeksplorasi cara bisnis jasa menjelaskan posisi, layanan, dan keunggulannya dengan jelas.",
    solution: "Website profil perusahaan dengan susunan layanan yang jelas, cerita proyek, dan jalur konsultasi langsung.",
    role: "Konsep, UI/UX, Frontend",
    year: "2026",
    tone: "blueprint",
    featured: true,
  },
  {
    slug: "forma-dashboard",
    name: "Forma Dashboard",
    category: "Dasbor & Panel Admin",
    kind: "Proyek Konsep",
    summary: "Dasbor operasional untuk bisnis yang sedang berkembang.",
    problem: "Informasi operasional sulit dipantau ketika tersebar di berbagai alat yang tidak saling terhubung.",
    solution: "Konsep dasbor terstruktur yang menyatukan metrik penting, aktivitas, dan pengelolaan bisnis dalam satu tampilan.",
    role: "Konsep produk, UI/UX, Frontend",
    year: "2026",
    tone: "stone",
    featured: true,
  },
  {
    slug: "kinetic-launch",
    name: "Kinetic Launch",
    category: "Halaman Promosi",
    kind: "Proyek Konsep",
    summary: "Halaman peluncuran produk dengan satu tujuan konversi yang jelas.",
    problem: "Kampanye perlu menjelaskan manfaat produk dengan cepat dan mengarahkan pengunjung pada satu tindakan.",
    solution: "Halaman promosi dengan alur cerita yang kuat, keunggulan produk, dan jalur tindakan yang ringkas.",
    role: "Konsep, UI/UX, Frontend",
    year: "2026",
    tone: "ink",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}