import Link from "next/link";
import type { CSSProperties } from "react";

type FeatureTone = "blueprint" | "stone" | "ink";
type ProductFeatureItem = {
  eyebrow: string;
  title: string;
  description: string;
  meta: string;
  href?: string;
  tone?: FeatureTone;
};
type ProductFeatureStackProps = {
  items: ProductFeatureItem[];
  variant: "service" | "project";
};

export function ProductFeatureStack({ items, variant }: ProductFeatureStackProps) {
  const center = (items.length - 1) / 2;
  return (
    <div className={`product-feature-stack product-feature-stack--${variant}`}>
      {items.map((item, index) => {
        const content = (
          <>
            <div className="product-feature-card-top">
              <span>{item.eyebrow}</span>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
            </div>
            <div className="product-feature-art" aria-hidden="true">
              <span className="feature-art-ring feature-art-ring--outer" />
              <span className="feature-art-ring feature-art-ring--inner" />
              <span className="feature-art-cross feature-art-cross--one" />
              <span className="feature-art-cross feature-art-cross--two" />
              <span className="feature-art-core">{variant === "service" ? "A" : "↗"}</span>
            </div>
            <div className="product-feature-card-copy">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
            <div className="product-feature-card-bottom">
              <span>{item.meta}</span>
              <span className="product-feature-arrow" aria-hidden="true">↗</span>
            </div>
          </>
        );
        const className = `product-feature-card tone-${item.tone ?? "blueprint"}`;
        const style = {
          "--card-index": index,
          "--card-offset-y": `${(index - center) * 14}px`,
          "--card-rotate": `${(index - center) * 2.5}deg`,
        } as CSSProperties;
        return item.href ? (
          <Link key={item.title} href={item.href} className={className} style={style}
            aria-label={variant === "project" ? `Lihat studi kasus ${item.title}` : `Konsultasikan layanan ${item.title}`}>
            {content}
          </Link>
        ) : (
          <article key={item.title} className={className} style={style}>{content}</article>
        );
      })}
    </div>
  );
}
