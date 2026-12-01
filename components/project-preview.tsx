import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./project-preview.module.css";

type ProjectCardItem = {
  eyebrow: string;
  title: string;
  description: string;
  meta: string;
  href: string;
  liveUrl?: string;
  tone?: "blueprint" | "stone" | "ink";
};

export function ProjectPreviewList({ items }: { items: ProjectCardItem[] }) {
  return (
    <div className={styles.gallery}>
      {items.map((item, index) => (
        <Link
          className={`${styles.card} ${styles[`tone_${item.tone ?? "blueprint"}`]}`}
          href={item.href}
          key={item.title}
        >
          <div className={styles.thumbnail} aria-hidden="true">
            <div className={styles.browser}>
              <div className={styles.browserBar}>
                <span /><span /><span />
                <i>{item.liveUrl ? new URL(item.liveUrl).hostname : "artiq.studio"}</i>
              </div>
              <div className={styles.mockSite}>
                <div className={styles.mockNav}><b>{item.title.split(" ")[0]}</b><span>MENU&nbsp;&nbsp; ABOUT&nbsp;&nbsp; CONTACT</span></div>
                <div className={styles.mockHero}>
                  <small>{item.eyebrow}</small>
                  <strong>{item.title}</strong>
                  <em>DESIGNED TO MOVE FORWARD ↗</em>
                </div>
                <div className={styles.mockBlocks}><span /><span /><span /></div>
              </div>
            </div>
            <span className={styles.viewHint}>LIHAT PROYEK <ArrowUpRight size={13} /></span>
          </div>
          <div className={styles.cardInfo}>
            <div className={styles.cardMeta}><span>{item.eyebrow}</span><span>{String(index + 1).padStart(2, "0")}</span></div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className={styles.cardBottom}><span>{item.meta}</span><span className={styles.arrow}><ArrowUpRight size={17} /></span></div>
          </div>
        </Link>
      ))}
    </div>
  );
}
