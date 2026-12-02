"use client";

import { ArrowUpRight } from "lucide-react";

export function PortfolioPartnershipBanner() {
  return (
    <section className="container partnership-banner-section" aria-labelledby="partnership-banner-title">
      <div className="partnership-banner">
        <div className="partnership-banner-copy">
          <span className="partnership-banner-eyebrow">Program kolaborasi terbatas / Artiq</span>
          <h2 id="partnership-banner-title">
            Bangun solusi digital bersama Artiq.
            <span> Penawaran khusus hingga 70%.</span>
          </h2>
          <p>Kesempatan kolaborasi untuk 10 proyek terpilih yang layak menjadi bagian dari portofolio Artiq.</p>
          <div className="partnership-banner-actions">
            <a className="button partnership-banner-button" href="#partnership-inquiry">
              Ajukan Proyek <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <span>10 proyek · Diskon berdasarkan evaluasi</span>
          </div>
        </div>
        <div className="partnership-banner-mark" aria-hidden="true">
          <span>ARTIQ</span>
          <strong>70</strong>
          <small>UP TO / %</small>
          <i />
        </div>
      </div>
    </section>
  );
}
