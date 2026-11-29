import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { projects } from "@/lib/projects";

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
          <div className="work-grid">
            {projects.map((project) => (
              <Link className="project-card" href={`/work/${project.slug}`} key={project.slug}>
                <div className={`project-visual tone-${project.tone}`}>
                  <div className="project-visual-inner">
                    <div className="preview-top"><span>{project.kind}</span><span>↗</span></div>
                    <div><span className="eyebrow">{project.category}</span><h3>{project.name}</h3></div>
                    <div className="preview-top"><span>{project.role}</span><span>{project.year}</span></div>
                  </div>
                </div>
                <div className="project-meta"><p>{project.name}<br /><small>{project.kind} · {project.category}</small></p><ArrowUpRight size={18} /></div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}