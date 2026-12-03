import Link from "next/link";
import styles from "./service-pricing.module.css";

const packages = [
  {
    number: "01",
    name: "Halaman Promosi",
    price: "Rp2.500.000",
    description: "Untuk memperkenalkan produk, layanan, atau penawaran dan mengarahkan calon pelanggan mengambil tindakan.",
    scope: "Landing page bisnis",
  },
  {
    number: "02",
    name: "Profil Perusahaan",
    price: "Rp4.500.000",
    description: "Website profesional untuk menjelaskan identitas, layanan, kredibilitas, dan informasi perusahaan.",
    scope: "Website company profile",
  },
  {
    number: "03",
    name: "Dasbor & Panel Admin",
    price: "Rp8.000.000",
    description: "Antarmuka pengelolaan data dan operasional yang disesuaikan dengan alur kerja bisnis.",
    scope: "Dashboard dan admin panel",
  },
  {
    number: "04",
    name: "Aplikasi Web Kustom",
    price: "Rp12.000.000",
    description: "Aplikasi web dengan fitur, peran pengguna, dan proses bisnis yang dirancang sesuai kebutuhan.",
    scope: "Custom web application",
  },
];

export function ServicePricing() {
  return (
    <section className={`container section ${styles.section}`} id="pricing" aria-labelledby="pricing-title">
      <div className="section-heading">
        <div>
          <span className="eyebrow">03 / Estimasi investasi</span>
          <h2 className="section-title" id="pricing-title">Harga awal yang transparan. Ruang lingkup yang jelas.</h2>
        </div>
        <p className="section-copy">Gunakan harga berikut sebagai titik awal perencanaan. Penawaran akhir ditentukan setelah kebutuhan dan ruang lingkup proyek disepakati.</p>
      </div>

      <div className={styles.grid}>
        {packages.map((item) => (
          <article className={styles.card} key={item.number}>
            <div className={styles.cardTop}>
              <span>{item.number} / LAYANAN</span>
              <span className={styles.dot} aria-hidden="true" />
            </div>
            <div>
              <h3>{item.name}</h3>
              <p className={styles.description}>{item.description}</p>
            </div>
            <div className={styles.priceBlock}>
              <span>Mulai dari</span>
              <strong>{item.price}</strong>
            </div>
            <div className={styles.cardBottom}>
              <span>{item.scope}</span>
              <Link href="#contact" aria-label={`Konsultasikan kebutuhan ${item.name}`}>Diskusikan proyek ↗</Link>
            </div>
          </article>
        ))}
      </div>

      <p className={styles.note}>
        Harga belum termasuk biaya layanan pihak ketiga, domain, hosting, atau infrastruktur berbayar jika diperlukan. Fitur, integrasi, konten, dan kebutuhan khusus dapat memengaruhi estimasi akhir.
      </p>
    </section>
  );
}
