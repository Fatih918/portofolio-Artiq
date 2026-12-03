import Link from "next/link";

import { ArrowDown, ArrowUpRight, Plus } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { Reveal } from "@/components/reveal";
import { projects } from "@/lib/projects";
import { ProductFeatureStack } from "@/components/product-feature-stack";
import { ProjectPreviewList } from "@/components/project-preview";
import { PortfolioPartnershipBanner } from "@/components/portfolio-partnership-banner";
import { PortfolioPartnershipForm } from "@/components/portfolio-partnership-form";
import { ServicePricing } from "@/components/service-pricing";

const services = [
  ["01", "Halaman Promosi", "Halaman promosi yang dirancang untuk menjelaskan penawaran dan mengarahkan pengunjung mengambil tindakan."],
  ["02", "Profil Perusahaan", "Website profesional yang menjelaskan identitas, layanan, dan keunggulan bisnis Anda."],
  ["03", "Aplikasi Web Kustom", "Aplikasi web yang dibuat sesuai kebutuhan dan alur kerja bisnis Anda."],
  ["04", "Dasbor & Panel Admin", "Antarmuka untuk mengelola data, operasional, dan aktivitas bisnis dengan lebih teratur."],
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

export function HomePage() {
  return (
    <main id="main-content" className="site-shell">
      <section className="container hero" id="top">
        <div className="hero-top">
          <div>
            <span className="eyebrow">Studio digital independen · Indonesia</span>
            <div className="hero-warranty-badge"><span className="warranty-pulse" /> Garansi website 30 hari <span className="hero-warranty-divider">/</span> Dukungan setelah serah terima</div>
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
              <div className="preview-top"><span>Artiq / Studio digital</span><span>STUDIO INDEPENDEN</span></div>
              <div className="preview-main">
                <h3>Wujudkan langkah bisnis berikutnya.</h3>
                <div className="preview-card"><span>PENGALAMAN PILIHAN</span><strong>Dirancang untuk<br />bisnis Anda.</strong><span>PELAJARI LEBIH LANJUT ↗</span></div>
              </div>
            </div>
          </div>
        </Reveal>
        <div className="hero-bottom"><span>Gulir untuk melihat</span><span>Perencanaan · Perancangan · Pengembangan</span></div>
      </section>

      <PortfolioPartnershipBanner />

      <section className="container section" id="work">
        <Reveal>
          <div className="section-heading">
            <div><span className="eyebrow">01 / Karya pilihan</span><h2 className="section-title">Karya pilihan,<br />dibuat dengan tujuan.</h2></div>
            <p className="section-copy">Kumpulan proyek dan konsep digital yang menunjukkan pendekatan kami dalam desain, teknologi, dan kebutuhan bisnis.</p>
          </div>
        </Reveal>
        <ProjectPreviewList
          items={projects.filter((project) => project.featured).map((project) => ({
            eyebrow: project.category,
            title: project.name,
            description: project.summary,
            meta: `${project.kind} · ${project.year}`,
            tone: project.tone,
            href: `/work/${project.slug}`,
            liveUrl: project.liveUrl,
          }))}
        />
        <div style={{ marginTop: 38 }}><Link className="button button-ghost" href="/work">Lihat semua karya <ArrowUpRight size={15} /></Link></div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <Reveal><div className="section-heading"><div><span className="eyebrow">02 / Layanan kami</span><h2 className="section-title">Solusi digital untuk kebutuhan bisnis.</h2></div><p className="section-copy">Solusi yang tepat berawal dari memahami masalah. Kami membantu menentukan kebutuhan sebelum memilih teknologi.</p></div></Reveal>
          <ProductFeatureStack
            variant="service"
            items={services.map(([number, title, description]) => ({
              eyebrow: `Layanan ${number}`,
              title,
              description,
              meta: "Diskusikan kebutuhan Anda",
              href: "#contact",
              tone: number === "02" ? ("stone" as const) : number === "03" ? ("ink" as const) : ("blueprint" as const),
            }))}
          />
        </div>
      </section>

      <ServicePricing />

      <section className="container section" id="approach">
        <Reveal><div className="section-heading"><div><span className="eyebrow">04 / Cara kerja kami</span><h2 className="section-title">Bukan sekadar membuat website.</h2></div><p className="section-copy">Kami memperhatikan setiap detail agar website berguna, meyakinkan, dan siap mendukung perkembangan bisnis.</p></div></Reveal>
        <div className="approach-grid">
          {principles.map(([number, title, description]) => <article className="approach-item" key={number}><span className="approach-index">Prinsip</span><div><h3>{title}</h3><p>{description}</p></div></article>)}
        </div>
      </section>

      <section className="container section warranty-section" id="warranty">
        <Reveal>
          <div className="warranty-panel">
            <div className="warranty-main">
              <span className="eyebrow">05 / Komitmen setelah serah terima</span>
              <h2 className="warranty-title display">Kami tetap bertanggung jawab setelah website diserahkan.</h2>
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
        <Reveal><div className="section-heading"><div><span className="eyebrow">06 / Alur pengerjaan</span><h2 className="section-title">Dari ide menjadi solusi digital.</h2></div><p className="section-copy">Proses yang transparan membantu menyamakan ekspektasi dan memastikan setiap tahap memiliki tujuan yang jelas.</p></div></Reveal>
        <div className="process-list">{steps.map(([number, title, description]) => <article className="process-item" key={number}><span>{number} / Tahap</span><h3>{title}</h3><p>{description}</p></article>)}</div>
      </section>

      <section className="container section" id="about">
        <div className="about-grid">
          <Reveal><div className="about-art"><span className="eyebrow">Tentang studio</span><div className="about-art-mark"><svg viewBox="0 0 160 160" fill="none" aria-hidden="true"><path d="M80 8 151 145H9L80 8Z" stroke="currentColor" strokeWidth="3"/><path d="M51 105h58M62 80h36" stroke="currentColor" strokeWidth="3"/><path d="m80 8 30 56" stroke="currentColor" strokeWidth="3"/></svg></div><span className="preview-top">ARTIQ / STUDIO DIGITAL</span></div></Reveal>
          <Reveal delay={0.08}><div className="about-copy"><span className="eyebrow">07 / Tentang Artiq</span><h2>Desain yang matang. Pengembangan yang tepat. Hasil yang jelas.</h2><p>Artiq adalah studio digital independen yang berfokus pada pembuatan website dan aplikasi web sesuai kebutuhan nyata. Kami memadukan desain dan pengembangan untuk membantu bisnis menyampaikan informasi dengan jelas, melayani pelanggan dengan lebih baik, dan meningkatkan efisiensi kerja.</p><p>Setiap proyek dimulai dengan memahami masalah. Solusinya harus menyesuaikan kebutuhan bisnis, bukan sebaliknya.</p></div></Reveal>
        </div>
      </section>

      <section className="container section" id="faq">
        <Reveal><div className="section-heading"><div><span className="eyebrow">08 / Pertanyaan umum</span><h2 className="section-title">Hal yang perlu Anda ketahui.</h2></div><p className="section-copy">Masih ada pertanyaan? Hubungi kami dan ceritakan kebutuhan Anda.</p></div></Reveal>
        <div className="faq-list">{faqs.map(([question, answer]) => <details className="faq-item" key={question}><summary>{question}<Plus size={18} /></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="container section" id="contact">
        <div className="cta-panel">
          <div><span className="eyebrow">Punya rencana membuat website?</span><h2>Mari wujudkan solusi digital yang tepat.</h2><p>Ceritakan rencana Anda. Kami akan membantu mewujudkannya menjadi solusi digital yang sesuai kebutuhan.</p></div>
          <a className="button" href="#inquiry">Mulai Konsultasi <ArrowUpRight size={16} /></a>
        </div>
        <div id="inquiry" className="inquiry-grid" style={{ paddingTop: 80 }}>
          <div><span className="eyebrow">Konsultasi proyek</span><h2 className="section-title" style={{ fontSize: "clamp(34px, 4vw, 52px)" }}>Ceritakan kebutuhan proyek Anda.</h2><p className="section-copy" style={{ marginTop: 20 }}>Isi formulir berikut, lalu lanjutkan konsultasi melalui WhatsApp. Tidak ada kewajiban untuk langsung menggunakan layanan kami.</p></div>
          <InquiryForm />
        </div>
      </section>

      <section className="container section partnership-inquiry-section" id="partnership-inquiry">
        <div className="partnership-inquiry-grid">
          <div className="partnership-inquiry-copy">
            <span className="eyebrow">Portfolio Partnership / Pendaftaran</span>
            <h2 className="section-title">Ceritakan proyek yang ingin Anda bangun.</h2>
            <p className="section-copy">Program ini ditujukan untuk 10 proyek terpilih. Artiq akan meninjau kebutuhan dan menentukan penawaran berdasarkan ruang lingkup serta kelayakan proyek.</p>
            <ul>
              <li>Diskon hingga 70%, berdasarkan hasil evaluasi.</li>
              <li>Ruang lingkup dan biaya disepakati sebelum pengerjaan.</li>
              <li>Garansi 30 hari setelah serah terima resmi.</li>
            </ul>
          </div>
          <PortfolioPartnershipForm />
        </div>
      </section>
    </main>
  );
}
