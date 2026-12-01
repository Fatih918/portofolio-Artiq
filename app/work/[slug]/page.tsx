import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github, Globe } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return {
      title: "Proyek tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.name} — Artiq`,
      description: project.summary,
      url: `/work/${project.slug}`,
      type: "article",
    },
    twitter: { card: "summary", title: project.name, description: project.summary },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <SiteNav />
      <main id="main-content" className="site-shell">
        <section className="container page-hero">
          <Link href="/work" className="eyebrow"><ArrowLeft size={13} /> Kembali ke portofolio</Link>
          <div className={`project-detail-hero project-visual tone-${project.tone}`} style={{ marginTop: 40 }}>
            <div className="preview-top"><span>{project.kind}</span><span>{project.year}</span></div>
            <div><span className="eyebrow">{project.category}</span><h1>{project.name}</h1><p>{project.summary}</p></div>
            <div className="preview-top"><span>{project.role}</span><span>ARTIQ / STUDI KASUS</span></div>
          </div>
        </section>
        {project.liveUrl ? (
          <section className="container project-live-preview">
            <div className="project-live-heading">
              <div><span className="eyebrow">Live website preview</span><h2>Jelajahi hasil proyek.</h2></div>
              <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer">
                Buka website <Globe size={15} /><ArrowUpRight size={15} />
              </a>
            </div>
            <div className="project-live-browser">
              <div className="project-live-toolbar"><span className="project-live-dots"><i /><i /><i /></span><span>{new URL(project.liveUrl).hostname}</span><ArrowUpRight size={14} /></div>
              <iframe
                src={project.liveUrl}
                title={`Live preview ${project.name}`}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <p className="project-live-note">Jika preview tidak dapat ditampilkan karena pengaturan keamanan website tujuan, gunakan tombol Buka website.</p>
          </section>
        ) : null}
        <section className="container detail-content">
          <span className="eyebrow">Tentang proyek</span>
          <h2>Latar belakang & tantangan</h2>
          <p>{project.problem}</p>
          <h2>Pendekatan & solusi</h2>
          <p>{project.solution}</p>
          <h2>Detail proyek</h2>
          <p>Jenis proyek: {project.kind}. Kategori: {project.category}. Peran: {project.role}. Tahun: {project.year}.</p>
          {project.status ? <p>Status: {project.status}.</p> : null}
          {project.stack?.length ? (
            <>
              <h2>Teknologi</h2>
              <ul className="project-stack-list">{project.stack.map((technology) => <li key={technology}>{technology}</li>)}</ul>
            </>
          ) : null}
          <div className="project-resource-links">
            {project.liveUrl ? <a className="button button-primary" href={project.liveUrl} target="_blank" rel="noreferrer"><Globe size={15} /> Kunjungi website <ArrowUpRight size={15} /></a> : null}
            {project.repositoryUrl ? <a className="button button-ghost" href={project.repositoryUrl} target="_blank" rel="noreferrer"><Github size={15} /> Lihat repositori <ArrowUpRight size={15} /></a> : null}
          </div>
          <Link className="button button-ghost" href="/#contact">Konsultasikan proyek serupa <ArrowUpRight size={15} /></Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
