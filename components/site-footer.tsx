import Link from "next/link";
import { Brand } from "@/components/brand";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="footer container">
      <div className="footer-top">
        <div>
          <Brand />
          <p className="footer-tagline">Solusi digital,<br />dibuat dengan tujuan.</p>
        </div>
        <div className="footer-col">
          <h4>Jelajahi</h4>
          <Link href="/work">Portofolio</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#process">Proses pengerjaan</Link>
          <Link href="/#about">Tentang Artiq</Link>
        </div>
        <div className="footer-col">
          <h4>Mulai konsultasi</h4>
          <Link href="/#contact">Konsultasi proyek <ArrowUpRight size={13} /></Link>
          <Link href="/#contact">Formulir konsultasi ↗</Link>
          <span className="muted" style={{ display: "block", marginTop: 14, fontSize: 12 }}>Tautan media sosial akan ditambahkan</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Artiq Studio</span>
        <span>Studio digital independen · Indonesia</span>
      </div>
    </footer>
  );
}