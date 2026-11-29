"use client";

import Link from "next/link";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand";

const links = [
  { label: "Portofolio", href: "/work" },
  { label: "Layanan", href: "/#services" },
  { label: "Garansi", href: "/#warranty" },
  { label: "Proses", href: "/#process" },
  { label: "Tentang", href: "/#about" },
];

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <Brand />
        <nav className="nav-links" aria-label="Navigasi utama">
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
        </nav>
        <div className="nav-actions">
          <Link className="button button-primary" href="/#contact">Konsultasi Proyek <ArrowUpRight size={15} /></Link>
          <button className="menu-toggle" aria-label={open ? "Tutup menu" : "Buka menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-menu" aria-label="Navigasi seluler">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
          <Link href="/#contact" onClick={() => setOpen(false)}>Konsultasi Proyek ↗</Link>
        </nav>
      )}
    </header>
  );
}