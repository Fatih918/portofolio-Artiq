import Link from "next/link";
import { Brand } from "@/components/brand";
import { ArrowUpRight } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="footer container">
      <div className="footer-top">
        <div>
          <Brand />
          <p className="footer-tagline">Digital solutions,<br />built with purpose.</p>
        </div>
        <div className="footer-col">
          <h4>Explore</h4>
          <Link href="/work">Selected work</Link>
          <Link href="/#services">Services</Link>
          <Link href="/#process">Our process</Link>
          <Link href="/#about">About Artiq</Link>
        </div>
        <div className="footer-col">
          <h4>Start a conversation</h4>
          <Link href="/#contact">Project inquiry <ArrowUpRight size={13} /></Link>
          <Link href="/#contact">Contact form ↗</Link>
          <span className="muted" style={{ display: "block", marginTop: 14, fontSize: 12 }}>Social links to be configured</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Artiq Studio</span>
        <span>Independent digital studio · Indonesia</span>
      </div>
    </footer>
  );
}