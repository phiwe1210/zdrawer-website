"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./Value.module.css";

export type ValueTile = {
  photo: StaticImageData;
  alt: string;
  title: string;
  text: string;
  amount: string;
  /** CSS object-position for the crop. */
  focus?: string;
  /** Put the text block on the right, e.g. when the left of the photo holds the phone. */
  textRight?: boolean;
  /** Marks a stand-in photo until a real one is made. */
  placeholder?: boolean;
};

const AUTOPLAY_MS = 5000;
const RESUME_AFTER_MS = 5000; // after an arrow press, swipe or key, wait this long before sliding on its own again

// Carousel of edge-to-edge value tiles (Phiwe, 30 Nov: "lets have them slideshowing / Scrolling past, and
// arows for the user to be able to also scroll"). Two tiles show on desktop, one on a phone.
// Native horizontal scrolling with scroll-snap gives swipe for free; autoplay moves one tile at a time,
// loops back to the start, and is off for prefers-reduced-motion.
// Pausing (Phiwe, 30 Nov, "have them moving automatically"): the tiles fill most of the screen, so pausing
// whenever the mouse is anywhere over them kept it still. It now pauses only while the pointer is on an
// arrow or the keyboard focus is inside, and resumes 5 s after an arrow, swipe or key.
export default function ValueCarousel({ tiles }: { tiles: ValueTile[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const holdUntil = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const step = useCallback(
    (dir: 1 | -1) => {
      const track = trackRef.current;
      if (!track) return;
      const tile = track.firstElementChild as HTMLElement | null;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const width = tile ? tile.getBoundingClientRect().width + gap : track.clientWidth;
      const max = track.scrollWidth - track.clientWidth;
      const at = track.scrollLeft;
      let next = at + dir * width;
      // The last position is usually less than a whole step away, so a step past the end first lands on
      // the end, and only a step from the end loops back to the start (and the same in reverse).
      if (next > max + 4) next = at < max - 4 ? max : 0;
      else if (next < -4) next = at > 4 ? 0 : max;
      track.scrollTo({ left: next, behavior: reduced ? "auto" : "smooth" });
    },
    [reduced],
  );

  const userStep = (dir: 1 | -1) => {
    holdUntil.current = Date.now() + RESUME_AFTER_MS;
    step(dir);
  };

  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => {
      if (Date.now() < holdUntil.current || document.hidden) return;
      step(1);
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [reduced, paused, step]);

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label="What you get with Zdrawer"
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          userStep(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          userStep(-1);
        }
      }}
    >
      <div
        ref={trackRef}
        className={styles.tiles}
        tabIndex={0}
        aria-label="Rewards, use the arrow keys to move between them"
        onPointerDown={() => {
          holdUntil.current = Date.now() + RESUME_AFTER_MS;
        }}
      >
        {tiles.map((t, i) => (
          <article
            key={t.title}
            className={`${styles.tile} ${t.textRight ? styles.textRight : ""}`}
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${tiles.length}`}
          >
            <Image
              src={t.photo}
              alt={t.alt}
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
              style={t.focus ? { objectPosition: t.focus } : undefined}
            />
            {t.placeholder && <span className={styles.placeholderTag}>Placeholder photo</span>}
            <div className={styles.tileText}>
              <span className={styles.rule} aria-hidden="true" />
              <h2 className={styles.tileTitle}>{t.title}</h2>
              <p>{t.text}</p>
              <p className={styles.amount}>{t.amount}</p>
            </div>
          </article>
        ))}
      </div>

      <button type="button" className={`${styles.arrow} ${styles.arrowPrev}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-label="Previous reward" onClick={() => userStep(-1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button type="button" className={`${styles.arrow} ${styles.arrowNext}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} aria-label="Next reward" onClick={() => userStep(1)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
