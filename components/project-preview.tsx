import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";

type FeatureTone = "blueprint" | "stone" | "ink";
type ProductFeatureItem = {
  eyebrow: string;
  title: string;
  description: string;
  meta: string;
  href?: string;
  liveUrl?: string;
  tone?: FeatureTone;
};
type ProductFeatureStackProps = {
  items: ProductFeatureItem[];
  variant: "service" | "project";
};

function ProjectPreview({ item, index, total }: { item: ProductFeatureItem; index: number; total: number }) {
  const hostname = item.liveUrl ? new URL(item.liveUrl).hostname : "Preview konsep";
  return (
    <article className={`project-preview-row tone-${item.tone ?? "blueprint"}`}>
      <div className="project-preview-window">
        <div className="project-preview-toolbar">
          <div className="project-preview-dots" aria-hidden="true"><i /><i /><i /></div>
          <span className="project-preview-url">{hostname}</span>
          {item.liveUrl ? (
            <a href={item.liveUrl} target="_blank" rel="noreferrer" aria-label={`Buka website ${item.title} di tab baru`}>
              <ExternalLink size={14} />
            </a>
          ) : <span className="project-preview-placeholder-label">CONCEPT</span>}
        </div>
        {item.liveUrl ? (
          <iframe
            src={item.liveUrl}
            title={`Preview website ${item.title}`}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="project-preview-placeholder">
            <span>{item.eyebrow}</span>
            <strong>{item.title}</strong>
            <p>{item.description}</p>
            <span>VISUAL CONCEPT / {String(index + 1).padStart(2, "0")}</span>
          </div>
        )}
      </div>
      <div className="project-preview-copy">
        <div className="project-preview-meta"><span>{item.eyebrow}</span><span>{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span></div>
        <h3>{item.title}</h3>
        <p>{item.description}</p>
        <span className="project-preview-kind">{item.meta}</span>
        <div className="project-preview-actions">
          {item.liveUrl ? (
            <a className="button button-primary" href={item.liveUrl} target="_blank" rel="noreferrer">
              Lihat website <ArrowUpRight size={15} />
            </a>
          ) : null}
          {item.href ? (
            <Link className="button button-ghost" href={item.href}>
              Studi kasus <ArrowUpRight size={15} />
            </Link>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function ProductFeatureStack({ items, variant }: ProductFeatureStackProps) {
  if (variant === "project") {
    return (
      <div className="project-preview-list">
        {items.map((item, index) => (
          <ProjectPreview key={item.title} item={item} index={index} total={items.length} />
        ))}
      </div>
    );
  }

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
              <span className="feature-art-core">A</span>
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
        } as import("react").CSSProperties;
        return item.href ? (
          <Link key={item.title} href={item.href} className={className} style={style}
            aria-label={`Konsultasikan layanan ${item.title}`}>
            {content}
          </Link>
        ) : (
          <article key={item.title} className={className} style={style}>{content}</article>
        );
      })}
    </div>
  );
}
