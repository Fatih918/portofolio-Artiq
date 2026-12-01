import { ArrowUpRight, Globe } from "lucide-react";
import styles from "./project-live-preview.module.css";

export function ProjectLivePreview({ url, title }: { url: string; title: string }) {
  return (
    <section className={styles.section}>
      <div className={styles.heading}>
        <div><span className="eyebrow">Live website preview</span><h2>Jelajahi hasil proyek.</h2></div>
        <a className="button button-primary" href={url} target="_blank" rel="noreferrer">
          Buka website <Globe size={15} /><ArrowUpRight size={15} />
        </a>
      </div>
      <div className={styles.browser}>
        <div className={styles.toolbar}>
          <span className={styles.dots}><i /><i /><i /></span>
          <span>{new URL(url).hostname}</span>
          <ArrowUpRight size={14} />
        </div>
        <iframe src={url} title={`Live preview ${title}`} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
      </div>
      <p className={styles.note}>Jika preview tidak dapat ditampilkan karena pengaturan keamanan website tujuan, gunakan tombol Buka website.</p>
    </section>
  );
}
