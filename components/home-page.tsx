"use client";

import Link from "next/link";

import { useState, type FormEvent } from "react";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/projects";

const services = [
  ["01", "Landing Page", "Conversion-focused web experiences designed to turn attention into meaningful action."],
  ["02", "Company Profile", "A clear, professional digital presence that communicates what your business stands for."],
  ["03", "Custom Web Application", "Purpose-built web applications shaped around your team's actual workflows."],
  ["04", "Dashboard & Admin Panel", "Practical interfaces for managing information, operations, and business activity."],
];

const principles = [
  ["01", "Design with intention", "Every interface decision should make the experience clearer, more useful, or more memorable."],
  ["02", "Built for usability", "A polished product should feel intuitive for the people who use it every day."],
  ["03", "Engineered to scale", "We consider maintainability and future needs from the beginning of the build."],
];

const steps = [
  ["01", "Discovery", "Understand your business, users, and project requirements."],
  ["02", "Strategy", "Define the right scope, structure, and technical direction."],
  ["03", "Design", "Shape the experience and interface around real user needs."],
  ["04", "Development", "Build, integrate, test, and refine the product."],
  ["05", "Launch", "Deploy the experience and hand over the finished product."],
  ["06", "Handover & Support", "Walk through the delivered website and begin the 30-day warranty period."],
];

const faqs = [
  ["What services does Artiq provide?", "Artiq focuses on landing pages, company profile websites, custom web applications, and dashboards or admin panels."],
  ["How does a project start?", "We begin with a conversation about your business, goals, requirements, and constraints. From there, we can define a suitable scope and next steps."],
  ["How long does development take?", "Timelines depend on scope, content readiness, integrations, and feedback cycles. A timeline is proposed after the requirements are understood."],
  ["How much does a website cost?", "Pricing depends on the deliverables and complexity. Share your requirements and we can discuss an appropriate scope."],
  ["Does every website include a warranty?", "Website projects delivered by Artiq include a 30-calendar-day warranty that starts on the officially recorded client handover date."],
  ["What does the 30-day warranty cover?", "The warranty covers bugs caused by Artiq's implementation, agreed functionality that does not work as specified, and reasonable minor content or presentation revisions. Requests must remain within the original project scope."],
  ["Are new features or major redesigns included?", "No. New features, additional pages or workflows, major redesigns, third-party service outages, and issues caused by changes made by others are outside the warranty. These can be scoped separately."],
  ["What happens after the warranty ends?", "After the 30-day period, ongoing maintenance and improvements can be arranged separately."],
];

function ProjectVisual({ tone, name, category }: { tone: string; name: string; category: string }) {
  return (
    <div className={`project-visual tone-${tone}`}>
      <div className="project-visual-inner">
        <div className="preview-top"><span>ARTIQ / SELECTED WORK</span><span>↗</span></div>
        <div>
          <span className="eyebrow">{category}</span>
          <h3>{name}</h3>
        </div>
        <div className="preview-top"><span>CONCEPT STUDY</span><span>2026</span></div>
      </div>
    </div>
  );
}

export function HomePage() {
  const [formState, setFormState] = useState<"idle" | "invalid" | "ready" | "missing-contact">("idle");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) {
      setFormState("invalid");
      return;
    }
    const data = new FormData(form);
    const summary = [
      "Hello Artiq, I'd like to discuss a project.",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Business: ${data.get("business")}`,
      `Service: ${data.get("service")}`,
      `Project: ${data.get("description")}`,
    ].join("\n");
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/[^0-9]/g, "");
    if (!whatsappNumber) {
      setFormState("missing-contact");
      return;
    }
    setFormState("ready");
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(summary)}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="site-shell">
      <section className="container hero" id="top">
        <div className="hero-top">
          <div>
            <span className="eyebrow">Independent digital studio · Indonesia</span>
            <div className="hero-warranty-badge"><span className="warranty-pulse" /> 30-DAY WEBSITE WARRANTY <span className="hero-warranty-divider">/</span> SUPPORT AFTER HANDOVER</div>
            <h1 className="hero-title display">We build digital experiences that <span className="accent">move businesses forward.</span></h1>
          </div>
          <div className="hero-aside">
            <p>Purposeful websites and digital solutions for businesses ready to grow. From a sharper online presence to tools built around the way you work—with support that continues after handover.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Discuss Your Project <ArrowUpRight size={15} /></a>
              <a className="button button-ghost" href="#work">Explore Our Work <ArrowDown size={15} /></a>
            </div>
          </div>
        </div>
        <Reveal>
          <div className="hero-showcase">
            <div className="showcase-note">
              <span className="eyebrow">Digital, with direction</span>
              <h2>Good work starts with a clear purpose.</h2>
              <div className="preview-top"><span>DESIGN / ENGINEERING</span><span>01 — 03</span></div>
            </div>
            <div className="showcase-preview">
              <div className="preview-top"><span>ARTIQ / DIGITAL STUDIO</span><span>EST. INDEPENDENTLY</span></div>
              <div className="preview-main">
                <h3>Make your next move meaningful.</h3>
                <div className="preview-card"><span>FEATURED EXPERIENCE</span><strong>Built around<br />your business.</strong><span>DISCOVER MORE ↗</span></div>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="hero-bottom"><span>Scroll to explore</span><span>Strategy · Design · Development</span></div>
      </section>

      <section className="container section" id="work">
        <Reveal>
          <div className="section-heading">
            <div><span className="eyebrow">01 / Selected work</span><h2 className="section-title">Selected work,<br />built with purpose.</h2></div>
            <p className="section-copy">A collection of digital concepts and experiences that show how we approach design, technology, and business needs.</p>
          </div>
        </Reveal>
        <div className="work-grid">
          {projects.slice(0, 2).map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08} className="project-card">
              <Link href={`/work/${project.slug}`}>
                <ProjectVisual tone={project.tone} name={project.name} category={project.category} />
                <div className="project-meta"><p>{project.name}<br /><small>{project.kind} · {project.category}</small></p><ArrowUpRight size={18} /></div>
              </Link>
            </Reveal>
          ))}
        </div>
        <div style={{ marginTop: 38 }}><Link className="button button-ghost" href="/work">View all projects <ArrowUpRight size={15} /></Link></div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <Reveal><div className="section-heading"><div><span className="eyebrow">02 / What we do</span><h2 className="section-title">Digital solutions for real business needs.</h2></div><p className="section-copy">The right solution depends on the problem. We help shape the scope before choosing the technology.</p></div></Reveal>
          <div className="service-list">
            {services.map(([number, title, description]) => <div className="service-row" key={number}><span className="service-number">{number}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight className="service-arrow" size={20} /></div>)}
          </div>
        </div>
      </section>

      <section className="container section">
        <Reveal><div className="section-heading"><div><span className="eyebrow">03 / Studio approach</span><h2 className="section-title">Not just another website.</h2></div><p className="section-copy">A considered approach to the details that make digital products useful, credible, and ready for what comes next.</p></div></Reveal>
        <div className="approach-grid">
          {principles.map(([number, title, description]) => <article className="approach-item" key={number}><span className="approach-index">{number} / PRINCIPLE</span><div><h3>{title}</h3><p>{description}</p></div></article>)}
        </div>
      </section>

      <section className="container section warranty-section" id="warranty">
        <Reveal>
          <div className="warranty-panel">
            <div className="warranty-main">
              <span className="eyebrow">04 / After-handover commitment</span>
              <h2 className="warranty-title display">We don&apos;t disappear <span className="accent">after delivery.</span></h2>
              <p className="warranty-description">Every website project delivered by Artiq comes with a 30-day warranty. We stay available to address implementation issues and reasonable minor revisions within the agreed project scope.</p>
              <a className="button button-primary" href="#faq">Explore warranty coverage <ArrowUpRight size={15} /></a>
            </div>
            <div className="warranty-side">
              <div className="warranty-number"><strong>30</strong><span>DAYS</span></div>
              <span className="warranty-side-label">FROM CLIENT HANDOVER</span>
              <div className="warranty-includes">
                <span><span className="warranty-check">✓</span> Implementation bug fixes</span>
                <span><span className="warranty-check">✓</span> Agreed-functionality fixes</span>
                <span><span className="warranty-check">✓</span> Reasonable minor revisions</span>
              </div>
              <p className="warranty-footnote">New features and major redesigns are scoped separately. See the FAQ for coverage details.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container section" id="process">
        <Reveal><div className="section-heading"><div><span className="eyebrow">05 / How we work</span><h2 className="section-title">From idea to digital product.</h2></div><p className="section-copy">A transparent process keeps expectations aligned and gives each stage a clear purpose.</p></div></Reveal>
        <div className="process-list">{steps.map(([number, title, description]) => <article className="process-item" key={number}><span>{number} / STEP</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="container section" id="about">
        <div className="about-grid">
          <Reveal><div className="about-art"><span className="eyebrow">About the studio</span><div className="about-art-mark"><svg viewBox="0 0 160 160" fill="none" aria-hidden="true"><path d="M80 8 151 145H9L80 8Z" stroke="currentColor" strokeWidth="3"/><path d="M51 105h58M62 80h36" stroke="currentColor" strokeWidth="3"/><path d="m80 8 30 56" stroke="currentColor" strokeWidth="3"/></svg></div><span className="preview-top">ARTIQ / DIGITAL STUDIO</span></div></Reveal>
          <Reveal delay={0.08}><div className="about-copy"><span className="eyebrow">06 / About Artiq</span><h2>Thoughtful design. Practical engineering. Clear outcomes.</h2><p>Artiq is an independent digital studio focused on creating websites and web-based tools that serve a real purpose. We bring design and development together to help businesses communicate clearly, serve customers better, and improve the way work gets done.</p><p>Every project starts with understanding the problem. The solution should fit the business—not the other way around.</p></div></Reveal>
        </div>
      </section>

      <section className="container section" id="faq">
        <Reveal><div className="section-heading"><div><span className="eyebrow">07 / Common questions</span><h2 className="section-title">A few things worth knowing.</h2></div><p className="section-copy">Still have a question? Start a conversation and tell us what you have in mind.</p></div></Reveal>
        <div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<Plus size={18} /></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="container section" id="contact">
        <div className="cta-panel">
          <div><span className="eyebrow" style={{ color: "#35442a" }}>Have a project in mind?</span><h2>Let&apos;s build something meaningful.</h2><p>Tell us what you&apos;re planning. We&apos;ll help you turn it into a purposeful digital solution.</p></div>
          <a className="button" href="#inquiry">Start a conversation <ArrowUpRight size={16} /></a>
        </div>
        <div id="inquiry" className="inquiry-grid" style={{ paddingTop: 80 }}>
          <div><span className="eyebrow">Project inquiry</span><h2 className="section-title" style={{ fontSize: "clamp(34px, 4vw, 52px)" }}>Tell us a little about your project.</h2><p className="section-copy" style={{ marginTop: 20 }}>Complete the form and continue the conversation through WhatsApp. No commitment required.</p></div>
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 18 }}>
            <label className="form-field">Full name<input name="name" required placeholder="Your name" /></label>
            <label className="form-field">Email address<input name="email" type="email" required placeholder="you@company.com" /></label>
            <label className="form-field">Business name<input name="business" required placeholder="Your business or company" /></label>
            <label className="form-field">Service needed<select name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Landing Page</option><option>Company Profile</option><option>Custom Web Application</option><option>Dashboard & Admin Panel</option><option>Not sure yet</option></select></label>
            <label className="form-field">Project description<textarea name="description" required rows={4} placeholder="What are you looking to build?" /></label>
            <button className="button button-primary" type="submit">Continue to WhatsApp <ArrowUpRight size={15} /></button>
            {formState === "ready" && <p role="status" className="form-feedback">WhatsApp opened with your inquiry summary. Send the message to complete your inquiry.</p>}
            {formState === "missing-contact" && <p role="alert" className="form-feedback">WhatsApp contact is not configured yet. Add NEXT_PUBLIC_WHATSAPP_NUMBER to the environment before accepting inquiries.</p>}
            {formState === "invalid" && <p role="alert" className="form-feedback">Please complete the required fields.</p>}
          </form>
        </div>
      </section>
    </main>
  );
}