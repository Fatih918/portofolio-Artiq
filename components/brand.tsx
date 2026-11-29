import Link from "next/link";

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 40 40"
      fill="none"
      className={className}
    >
      <path d="M20 3.5 37 34H3L20 3.5Z" stroke="currentColor" strokeWidth="2.5" />
      <path d="M13.2 25.5h13.6M16.5 19.5h7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="square" />
      <path d="m20 3.5 7.2 13" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <Link className="brand" href="/" aria-label="Beranda Artiq">
      <span className="brand-mark"><BrandMark /></span>
      {!compact && <span>ARTIQ<span className="accent">.</span></span>}
    </Link>
  );
}