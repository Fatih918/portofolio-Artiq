"use client";

import Link from "next/link";

import { useState, type FormEvent } from "react";
import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/projects";

const services = [
  ["01", "Landing Page", "Halaman promosi yang dirancang untuk menjelaskan penawaran dan mengarahkan pengunjung mengambil tindakan."],
  ["02", "Company Profile", "Website profesional yang menjelaskan identitas, layanan, dan keunggulan bisnis Anda."],
  ["03", "Custom Web Application", "Aplikasi web yang dibuat sesuai kebutuhan dan alur kerja bisnis Anda."],
  ["04", "Dashboard & Admin Panel", "Antarmuka untuk mengelola data, operasional, dan aktivitas bisnis dengan lebih teratur."],
];

const principles = [
  ["01", "Desain yang punya tujuan", "Setiap keputusan desain harus membuat website lebih mudah dipahami, berguna, dan nyaman digunakan."],
  ["02", "Mudah digunakan", "Website yang baik harus terasa mudah digunakan oleh pelanggan maupun tim Anda."],
  ["03", "Dibangun untuk berkembang", "Kami mempertimbangkan kemudahan pengembangan dan kebutuhan bisnis ke depannya sejak awal."],
];

const steps = [
  ["01", "Diskusi kebutuhan", "Memahami bisnis, calon pengguna, dan kebutuhan website Anda."],
  ["02", "Perencanaan", "Menentukan ruang lingkup, struktur, dan pendekatan teknis yang tepat."],
  ["03", "Perancangan", "Merancang tampilan dan pengalaman sesuai kebutuhan pengguna."],
  ["04", "Pengembangan", "Membangun, mengintegrasikan, menguji, dan menyempurnakan website."],
  ["05", "Peluncuran", "Menerbitkan website dan menyerahkannya kepada Anda."],
  ["06", "Serah terima & dukungan", "Menjelaskan penggunaan website dan memulai masa garansi 30 hari."],
];

const faqs = [
  ["Layanan apa saja yang disediakan Artiq?", "Artiq menyediakan pembuatan halaman promosi, website profil perusahaan, aplikasi web kustom, serta dasbor dan panel admin."],
  ["Bagaimana proses memulai proyek?", "Kami memulai dengan diskusi mengenai bisnis, tujuan, kebutuhan, dan batasan proyek. Setelah itu, kami menyusun ruang lingkup dan langkah pengerjaan yang sesuai."],
  ["Berapa lama proses pengerjaan website?", "Waktu pengerjaan bergantung pada ruang lingkup, kesiapan konten, integrasi, dan proses peninjauan. Estimasi akan diberikan setelah kebutuhan proyek dipahami."],
  ["Berapa biaya pembuatan website?", "Biaya menyesuaikan kebutuhan dan tingkat kompleksitas website. Ceritakan kebutuhan Anda agar kami bisa menyusun penawaran yang sesuai."],
  ["Apakah setiap website mendapatkan garansi?", "Setiap proyek website dari Artiq mendapatkan garansi selama 30 hari kalender, terhitung sejak tanggal serah terima resmi yang dicatat bersama klien."],
  ["Apa saja yang ditanggung garansi 30 hari?", "Garansi mencakup perbaikan bug akibat implementasi Artiq, fungsi yang tidak berjalan sesuai kesepakatan, serta revisi minor konten atau tampilan yang masih wajar. Permintaan harus tetap berada dalam ruang lingkup proyek awal."],
  ["Apakah fitur baru atau perubahan desain besar termasuk garansi?", "Tidak. Penambahan fitur, halaman atau alur kerja baru, perubahan desain besar, gangguan layanan pihak ketiga, dan masalah akibat perubahan oleh pihak lain tidak termasuk garansi. Kebutuhan tersebut dapat dibahas sebagai pekerjaan terpisah."],
  ["Bagaimana jika masa garansi sudah berakhir?", "Setelah masa garansi 30 hari berakhir, layanan pemeliharaan dan pengembangan lanjutan dapat dibicarakan secara terpisah."],
];

function ProjectVisual({ tone, name, category }: { tone: string; name: string; category: string }) {
  return (
    <div className={`project-visual tone-${tone}`}>
      <div className="project-visual-inner">
        <div className="preview-top"><span>ARTIQ / KARYA PILIHAN</span><span>↗</span></div>
        <div>
          <span className="eyebrow">{category}</span>
          <h3>{name}</h3>
        </div>
        <div className="preview-top"><span>PROYEK KONSEP</span><span>2026</span></div>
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
      "Halo Artiq, saya ingin konsultasi mengenai proyek website.",
      `Nama: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Nama bisnis: ${data.get("business")}`,
      `Layanan: ${data.get("service")}`,
      `Kebutuhan proyek: ${data.get("description")}`,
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
            <span className="eyebrow">Studio digital independen · Indonesia</span>
            <div className="hero-warranty-badge"><span className="warranty-pulse" /> GARANSI WEBSITE 30 HARI <span className="hero-warranty-divider">/</span> DUKUNGAN SETELAH SERAH TERIMA</div>
            <h1 className="hero-title display">Kami membangun website dan solusi digital yang <span className="accent">membantu bisnis berkembang.</span></h1>
          </div>
          <div className="hero-aside">
            <p>Website dan solusi digital yang membantu bisnis tampil lebih profesional dan bekerja lebih efektif. Kami juga tetap mendampingi setelah website diserahterimakan.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#contact">Konsultasikan Proyek <ArrowUpRight size={15} /></a>
              <a className="button button-ghost" href="#work">Lihat Karya Kami <ArrowDown size={15} /></a>
            </div>
          </div>
        </div>
        <Reveal>
          <div className="hero-showcase">
            <div className="showcase-note">
              <span className="eyebrow">Digital dengan arah yang jelas</span>
              <h2>Hasil yang baik dimulai dari tujuan yang jelas.</h2>
              <div className="preview-top"><span>DESAIN / PENGEMBANGAN</span><span>01 — 03</span></div>
            </div>
            <div className="showcase-preview">
              <div className="preview-top"><span>ARTIQ / STUDIO DIGITAL</span><span>STUDIO INDEPENDEN</span></div>
              <div className="preview-main">
                <h3>Wujudkan langkah bisnis berikutnya.</h3>
                <div className="preview-card"><span>PENGALAMAN PILIHAN</span><strong>Dirancang untuk<br />bisnis Anda.</strong><span>PELAJARI LEBIH LANJUT ↗</span></div>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="hero-bottom"><span>Gulir untuk melihat</span><span>Perencanaan · Perancangan · Pengembangan</span></div>
      </section>

      <section className="container section" id="work">
        <Reveal>
          <div className="section-heading">
            <div><span className="eyebrow">01 / Karya pilihan</span><h2 className="section-title">Karya pilihan,<br />dibuat dengan tujuan.</h2></div>
            <p className="section-copy">Kumpulan proyek dan konsep digital yang menunjukkan pendekatan kami dalam desain, teknologi, dan kebutuhan bisnis.</p>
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
        <div style={{ marginTop: 38 }}><Link className="button button-ghost" href="/work">Lihat semua karya <ArrowUpRight size={15} /></Link></div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <Reveal><div className="section-heading"><div><span className="eyebrow">02 / Layanan kami</span><h2 className="section-title">Solusi digital untuk kebutuhan bisnis.</h2></div><p className="section-copy">Solusi yang tepat berawal dari memahami masalah. Kami membantu menentukan kebutuhan sebelum memilih teknologi.</p></div></Reveal>
          <div className="service-list">
            {services.map(([number, title, description]) => <div className="service-row" key={number}><span className="service-number">{number}</span><h3>{title}</h3><p>{description}</p><ArrowUpRight className="service-arrow" size={20} /></div>)}
          </div>
        </div>
      </section>

      <section className="container section">
        <Reveal><div className="section-heading"><div><span className="eyebrow">03 / Cara kerja kami</span><h2 className="section-title">Bukan sekadar membuat website.</h2></div><p className="section-copy">Kami memperhatikan setiap detail agar website berguna, meyakinkan, dan siap mendukung perkembangan bisnis.</p></div></Reveal>
        <div className="approach-grid">
          {principles.map(([number, title, description]) => <article className="approach-item" key={number}><span className="approach-index">{number} / PRINCIPLE</span><div><h3>{title}</h3><p>{description}</p></div></article>)}
        </div>
      </section>

      <section className="container section warranty-section" id="warranty">
        <Reveal>
          <div className="warranty-panel">
            <div className="warranty-main">
              <span className="eyebrow">04 / Komitmen setelah serah terima</span>
              <h2 className="warranty-title display">Kami tidak lepas tangan <span className="accent">setelah website diserahkan.</span></h2>
              <p className="warranty-description">Setiap website yang dibuat Artiq dilengkapi garansi 30 hari. Kami siap membantu memperbaiki kendala implementasi dan menangani revisi minor yang wajar sesuai ruang lingkup proyek.</p>
              <a className="button button-primary" href="#faq">Lihat cakupan garansi <ArrowUpRight size={15} /></a>
            </div>
            <div className="warranty-side">
              <div className="warranty-number"><strong>30</strong><span>HARI</span></div>
              <span className="warranty-side-label">SEJAK SERAH TERIMA</span>
              <div className="warranty-includes">
                <span><span className="warranty-check">✓</span> Perbaikan bug implementasi</span>
                <span><span className="warranty-check">✓</span> Perbaikan fungsi sesuai kesepakatan</span>
                <span><span className="warranty-check">✓</span> Revisi minor yang wajar</span>
              </div>
              <p className="warranty-footnote">Fitur baru dan perubahan besar dibahas sebagai pekerjaan terpisah. Lihat FAQ untuk detail garansi.</p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container section" id="process">
        <Reveal><div className="section-heading"><div><span className="eyebrow">05 / Alur pengerjaan</span><h2 className="section-title">Dari ide menjadi solusi digital.</h2></div><p className="section-copy">Proses yang transparan membantu menyamakan ekspektasi dan memastikan setiap tahap memiliki tujuan yang jelas.</p></div></Reveal>
        <div className="process-list">{steps.map(([number, title, description]) => <article className="process-item" key={number}><span>{number} / STEP</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="container section" id="about">
        <div className="about-grid">
          <Reveal><div className="about-art"><span className="eyebrow">About the studio</span><div className="about-art-mark"><svg viewBox="0 0 160 160" fill="none" aria-hidden="true"><path d="M80 8 151 145H9L80 8Z" stroke="currentColor" strokeWidth="3"/><path d="M51 105h58M62 80h36" stroke="currentColor" strokeWidth="3"/><path d="m80 8 30 56" stroke="currentColor" strokeWidth="3"/></svg></div><span className="preview-top">ARTIQ / STUDIO DIGITAL</span></div></Reveal>
          <Reveal delay={0.08}><div className="about-copy"><span className="eyebrow">06 / Tentang Artiq</span><h2>Desain yang matang. Pengembangan yang tepat. Hasil yang jelas.</h2><p>Artiq adalah studio digital independen yang berfokus pada pembuatan website dan aplikasi web sesuai kebutuhan nyata. Kami memadukan desain dan pengembangan untuk membantu bisnis menyampaikan informasi dengan jelas, melayani pelanggan dengan lebih baik, dan meningkatkan efisiensi kerja.</p><p>Setiap proyek dimulai dengan memahami masalah. Solusinya harus menyesuaikan kebutuhan bisnis, bukan sebaliknya.</p></div></Reveal>
        </div>
      </section>

      <section className="container section" id="faq">
        <Reveal><div className="section-heading"><div><span className="eyebrow">07 / Pertanyaan umum</span><h2 className="section-title">Hal yang perlu Anda ketahui.</h2></div><p className="section-copy">Masih ada pertanyaan? Hubungi kami dan ceritakan kebutuhan Anda.</p></div></Reveal>
        <div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<Plus size={18} /></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="container section" id="contact">
        <div className="cta-panel">
          <div><span className="eyebrow" style={{ color: "#35442a" }}>Punya rencana membuat website?</span><h2>Mari wujudkan solusi digital yang tepat.</h2><p>Ceritakan rencana Anda. Kami akan membantu mewujudkannya menjadi solusi digital yang sesuai kebutuhan.</p></div>
          <a className="button" href="#inquiry">Mulai Konsultasi <ArrowUpRight size={16} /></a>
        </div>
        <div id="inquiry" className="inquiry-grid" style={{ paddingTop: 80 }}>
          <div><span className="eyebrow">Konsultasi proyek</span><h2 className="section-title" style={{ fontSize: "clamp(34px, 4vw, 52px)" }}>Ceritakan kebutuhan proyek Anda.</h2><p className="section-copy" style={{ marginTop: 20 }}>Isi formulir berikut, lalu lanjutkan konsultasi melalui WhatsApp. Tidak ada kewajiban untuk langsung menggunakan layanan kami.</p></div>
          <form onSubmit={handleSubmit} style={{ display: "grid", gap: 18 }}>
            <label className="form-field">Nama lengkap<input name="name" required placeholder="Nama Anda" /></label>
            <label className="form-field">Alamat email<input name="email" type="email" required placeholder="you@company.com" /></label>
            <label className="form-field">Nama bisnis<input name="business" required placeholder="Nama usaha atau perusahaan Anda" /></label>
            <label className="form-field">Layanan yang dibutuhkan<select name="service" required defaultValue=""><option value="" disabled>Pilih layanan</option><option>Landing Page</option><option>Company Profile</option><option>Custom Web Application</option><option>Dashboard & Admin Panel</option><option>Belum yakin</option></select></label>
            <label className="form-field">Ceritakan kebutuhan proyek<textarea name="description" required rows={4} placeholder="Website atau aplikasi seperti apa yang ingin Anda buat?" /></label>
            <button className="button button-primary" type="submit">Lanjutkan ke WhatsApp <ArrowUpRight size={15} /></button>
            {formState === "ready" && <p role="status" className="form-feedback">WhatsApp terbuka dengan ringkasan konsultasi Anda. Kirim pesan tersebut untuk menyelesaikan permintaan konsultasi.</p>}
            {formState === "missing-contact" && <p role="alert" className="form-feedback">Nomor WhatsApp belum dikonfigurasi. Tambahkan NEXT_PUBLIC_WHATSAPP_NUMBER sebelum formulir konsultasi digunakan.</p>}
            {formState === "invalid" && <p role="alert" className="form-feedback">Silakan lengkapi semua kolom yang wajib diisi.</p>}
          </form>
        </div>
      </section>
    </main>
  );
}