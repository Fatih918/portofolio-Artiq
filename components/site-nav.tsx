"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/brand";
import AlgoliaBlueButton from "@/components/animata/button/algolia-blue-button";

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
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    mobileMenuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuToggleRef.current?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className={`nav-wrap ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <Brand />
        <nav className="nav-links" aria-label="Navigasi utama">
          {links.map((link) => (
            <AlgoliaBlueButton key={link.href} href={link.href} className="nav-link-button">
              {link.label}
            </AlgoliaBlueButton>
          ))}
        </nav>
        <div className="nav-actions">
          <AlgoliaBlueButton href="/#contact" aria-label="Konsultasi proyek">Konsultasi Proyek <ArrowUpRight size={15} /></AlgoliaBlueButton>
          <button
            ref={menuToggleRef}
            className="menu-toggle"
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((current) => !current)}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
      {open && (
        <nav
          ref={mobileMenuRef}
          id="mobile-navigation"
          className="mobile-menu"
          aria-label="Navigasi seluler"
        >
          {links.map((link) => (
            <AlgoliaBlueButton key={link.href} href={link.href} onClick={closeMenu} className="nav-link-button mobile-nav-button">
              {link.label}
            </AlgoliaBlueButton>
          ))}
          <AlgoliaBlueButton href="/#contact" onClick={closeMenu} className="mobile-nav-button">Konsultasi Proyek ↗</AlgoliaBlueButton>
        </nav>
      )}
    </header>
  );
}
