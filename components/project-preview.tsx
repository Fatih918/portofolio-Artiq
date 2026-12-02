"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, RotateCw } from "lucide-react";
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

function FlipProjectCard({ item, index }: { item: ProjectCardItem; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const hasFlippedRef = useRef(false);
  const frontDetailButtonRef = useRef<HTMLButtonElement>(null);
  const backReturnButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!hasFlippedRef.current) return;

    if (flipped) {
      backReturnButtonRef.current?.focus();
    } else {
      frontDetailButtonRef.current?.focus();
    }
  }, [flipped]);

  return (
    <article className={`${styles.card} ${styles[`tone_${item.tone ?? "blueprint"}`]}`}>
      <div className={`${styles.cardInner} ${flipped ? styles.flipped : ""}`}>
        <div className={styles.cardFace} aria-hidden={flipped} inert={flipped}>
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
            <span className={styles.viewHint}>PROJECT PREVIEW <span>↗</span></span>
          </div>
          <div className={styles.cardInfo}>
            <div className={styles.cardMeta}><span>{item.eyebrow}</span><span>{String(index + 1).padStart(2, "0")}</span></div>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className={styles.cardBottom}>
              <span>{item.meta}</span>
              <button
                ref={frontDetailButtonRef}
                className={styles.flipButton}
                type="button"
                aria-pressed={flipped}
                aria-label={`Lihat detail ${item.title}`}
                onClick={() => {
                  hasFlippedRef.current = true;
                  setFlipped(true);
                }}
              >
                Detail <RotateCw size={15} />
              </button>
            </div>
          </div>
        </div>

        <div className={`${styles.cardFace} ${styles.cardBack}`} aria-hidden={!flipped} inert={!flipped}>
          <div className={styles.backTop}>
            <span className={styles.backIndex}>PROJECT / {String(index + 1).padStart(2, "0")}</span>
            <button
              ref={backReturnButtonRef}
              className={styles.flipButton}
              type="button"
              onClick={() => {
                hasFlippedRef.current = true;
                setFlipped(false);
              }}
              aria-label={`Kembali ke preview ${item.title}`}
            >
              <ArrowLeft size={15} /> Kembali
            </button>
          </div>
          <div className={styles.backContent}>
            <span className={styles.backEyebrow}>{item.eyebrow}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <span className={styles.backMeta}>{item.meta}</span>
          </div>
          <div className={styles.backActions}>
            <Link className={styles.detailLink} href={item.href}>
              Pelajari project <ArrowUpRight size={16} />
            </Link>
            {item.liveUrl ? (
              <a className={styles.liveLink} href={item.liveUrl} target="_blank" rel="noreferrer">
                Kunjungi website <ArrowUpRight size={15} />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectPreviewList({ items }: { items: ProjectCardItem[] }) {
  return (
    <div className={styles.gallery}>
      {items.map((item, index) => (
        <FlipProjectCard item={item} index={index} key={item.title} />
      ))}
    </div>
  );
}
