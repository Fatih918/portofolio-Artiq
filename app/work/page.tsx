import type { Metadata } from "next";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { projects } from "@/lib/projects";
import { ProjectPreviewList } from "@/components/project-preview";

export const metadata: Metadata = {
  title: "Portofolio",
  description: "Lihat pilihan proyek dan konsep digital Artiq.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Portofolio — Artiq",
    description: "Lihat pilihan proyek dan konsep digital Artiq.",
    url: "/work",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portofolio — Artiq",
    description: "Lihat pilihan proyek dan konsep digital Artiq.",
    images: ["/opengraph-image"],
  },
};

export default function WorkPage() {
  return (
    <>
      <SiteNav />
      <main id="main-content" className="site-shell">
        <section className="container page-hero">
          <span className="eyebrow">Portofolio / Karya pilihan</span>
          <h1>Ide yang diwujudkan menjadi pengalaman digital.</h1>
          <p className="section-copy">Pilihan proyek dan konsep yang menunjukkan perpaduan desain terarah dan pengembangan yang fungsional.</p>
        </section>
        <section className="container" style={{ paddingBottom: 120 }}>
          <ProjectPreviewList
            items={projects.map((project) => ({
              eyebrow: project.category,
              title: project.name,
              description: project.summary,
              meta: `${project.kind} · ${project.year}`,
              tone: project.tone,
              href: `/work/${project.slug}`,
              liveUrl: project.liveUrl,
            }))}
          />
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
