import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import styles from "./project-preview.module.css";

type ProjectPreviewItem = {
  eyebrow: string;
  title: string;
  description: string;
  meta: string;
  href: string;
  liveUrl?: string;
  tone?: "blueprint" | "stone" | "ink";
};

export function ProjectPreviewList({ items }: { items: ProjectPreviewItem[] }) {
  return (
    <div className={styles.list}>
      {items.map((item, index) => {
        const hostname = item.liveUrl ? new URL(item.liveUrl).hostname : "Preview konsep";
        return (
          <article className={`${styles.row} ${styles[`tone_${item.tone ?? "blueprint"}`]}`} key={item.title}>
            <div className={styles.window}>
              <div className={styles.toolbar}>
                <div className={styles.dots} aria-hidden="true"><i /><i /><i /></div>
                <span className={styles.url}>{hostname}</span>
                {item.liveUrl ? (
                  <a href={item.liveUrl} target="_blank" rel="noreferrer" aria-label={`Buka website ${item.title} di tab baru`}>
                    <ExternalLink size={14} />
                  </a>
                ) : <span className={styles.concept}>CONCEPT</span>}
              </div>
              {item.liveUrl ? (
                <iframe
                  className={styles.frame}
                  src={item.liveUrl}
                  title={`Preview website ${item.title}`}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <div className={styles.placeholder}>
                  <span>{item.eyebrow}</span>
                  <strong>{item.title}</strong>
                  <p>{item.description}</p>
                  <span>VISUAL CONCEPT / {String(index + 1).padStart(2, "0")}</span>
                </div>
              )}
            </div>
            <div className={styles.copy}>
              <div className={styles.meta}><span>{item.eyebrow}</span><span>{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className={styles.kind}>{item.meta}</span>
              <div className={styles.actions}>
                {item.liveUrl ? (
                  <a className="button button-primary" href={item.liveUrl} target="_blank" rel="noreferrer">
                    Lihat website <ArrowUpRight size={15} />
                  </a>
                ) : null}
                <Link className="button button-ghost" href={item.href}>
                  Studi kasus <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
