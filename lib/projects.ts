export type ProjectKind = "Proyek Klien" | "Proyek Konsep" | "Proyek Mandiri" | "Studi Portofolio";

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
  status?: string;
  stack?: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "credo-store",
    name: "Credo Store",
    category: "Storefront & E-commerce",
    kind: "Proyek Mandiri",
    summary: "Storefront mobile-first untuk katalog layanan, perhitungan harga, dan pemesanan melalui WhatsApp.",
    problem: "Pelanggan membutuhkan cara yang jelas untuk memahami pilihan layanan, membandingkan harga, dan menyiapkan pesanan tanpa proses yang membingungkan.",
    solution: "Membangun storefront dengan katalog dan detail paket, pricing engine, validasi formulir pesanan, serta handoff ke WhatsApp. Fondasi Supabase, autentikasi admin, dan otorisasi berbasis peran juga telah disiapkan; beberapa fitur administrasi dan pembacaan katalog berbasis database masih dalam pengembangan.",
    role: "Perancangan produk, UI, Frontend, Backend",
    year: "2026",
    tone: "blueprint",
    status: "Dalam pengembangan",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    repositoryUrl: "https://github.com/Fatih918/Credo-Store",
    liveUrl: "https://credo-store.vercel.app/",
    featured: true,
  },
  {
    slug: "personal-schedule",
    name: "Personal Schedule",
    category: "Aplikasi Produktivitas",
    kind: "Proyek Mandiri",
    summary: "Aplikasi perencanaan aktivitas harian dengan jadwal berulang, Daily Plan, dan riwayat aktivitas.",
    problem: "Jadwal rutin dan aktivitas harian membutuhkan pengelolaan yang konsisten, sementara perubahan jadwal tidak boleh merusak catatan aktivitas yang sudah terjadi.",
    solution: "Mengembangkan fondasi aplikasi dengan pemisahan definisi jadwal dan snapshot aktivitas, evaluasi recurrence, aktivasi Daily Plan secara transaksional, pelacakan status aktivitas, serta riwayat. Autentikasi Google dan kontrol keamanan API juga telah diintegrasikan; proyek masih dalam tahap pengembangan dan validasi.",
    role: "Perancangan produk, UI, Frontend, Backend",
    year: "2026",
    tone: "stone",
    status: "Dalam pengembangan",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Auth.js"],
    repositoryUrl: "https://github.com/Fatih918/personal_schedule_app",
    liveUrl: "https://personalscheduleapp.vercel.app/",
    featured: true,
  },
  {
    slug: "example-interior",
    name: "Example Interior",
    category: "Website Profil & Portofolio",
    kind: "Studi Portofolio",
    summary: "Website konsep untuk bisnis desain interior dan penataan ruang, dikembangkan dari brief proyek yang dibatalkan.",
    problem: "Brief awal membutuhkan presentasi digital yang mampu memperkenalkan layanan, menampilkan pendekatan desain, dan memberi pengunjung jalur untuk menjelajahi konten secara terstruktur.",
    solution: "Mengembangkan ulang konsep tersebut sebagai studi portofolio mandiri. Identitas klien, informasi kontak, alamat, testimoni, dan klaim bisnis spesifik telah dihilangkan. Visual interior digunakan sebagai referensi ilustratif, bukan dokumentasi hasil proyek klien.",
    role: "UI/UX, Frontend Development",
    year: "2026",
    tone: "ink",
    status: "Demo portofolio",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    repositoryUrl: "https://github.com/Fatih918/Keyna-interior-web",
    liveUrl: "https://example-interior-portofolio.vercel.app/",
    featured: true,
  },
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
