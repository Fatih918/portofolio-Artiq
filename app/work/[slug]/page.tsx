import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project?.name ?? "Project",
    description: project?.summary,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <SiteNav />
      <main className="site-shell">
        <section className="container page-hero">
          <Link href="/work" className="eyebrow"><ArrowLeft size={13} /> Back to selected work</Link>
          <div className={`project-detail-hero project-visual tone-${project.tone}`} style={{ marginTop: 40 }}>
            <div className="preview-top"><span>{project.kind}</span><span>{project.year}</span></div>
            <div><span className="eyebrow">{project.category}</span><h1>{project.name}</h1><p>{project.summary}</p></div>
            <div className="preview-top"><span>{project.role}</span><span>ARTIQ / CASE STUDY</span></div>
          </div>
        </section>
        <section className="container detail-content">
          <span className="eyebrow">The project</span>
          <h2>Context & challenge</h2>
          <p>{project.problem}</p>
          <h2>Approach & solution</h2>
          <p>{project.solution}</p>
          <h2>Project details</h2>
          <p>Project type: {project.kind}. Category: {project.category}. Role: {project.role}. Year: {project.year}.</p>
          <Link className="button button-ghost" href="/#contact">Discuss a similar project <ArrowUpRight size={15} /></Link>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}