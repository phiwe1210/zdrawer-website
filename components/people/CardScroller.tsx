"use client";

import { useEffect, useRef, useState } from "react";
import ZdCard from "@/components/brand/ZdCard";
import styles from "./CardScroller.module.css";

// "/" how it works, told by one card as you scroll (pinned section):
// join (a new card, R0.00 and a welcome voucher) → show (it flips to the member QR)
// → save (rands and stamps count up) → every shop (the other cards fan out behind it).
// Scroll position drives everything, so nothing moves on its own. All data is fictional.

const STEPS = [
  { title: "Join with your number", text: "Scan the QR at the counter and give your phone number. No app, no plastic card, no PIN, no ID number." },
  { title: "Show your card when you pay", text: "Tap your card to show its QR, or just give your number at the till." },
  { title: "Savings in rands", text: "See exactly what you've saved, usable from R5. Nothing expires, even if you don't visit for a while." },
  { title: "Every local shop, one drawer", text: "Each shop you join adds its card. Only you see them all; a shop only sees its own." },
];

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const smooth = (a: number, b: number, x: number) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export default function CardScroller() {
  const section = useRef<HTMLElement>(null);
  const [f, setF] = useState(0); // 0..3 across the four steps

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? clamp(-r.top / travel) : 0;
      setF(p * 3.4 - 0.15);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const step = Math.min(3, Math.max(0, Math.round(f)));
  const flip = smooth(0.55, 0.95, f) - smooth(1.55, 1.95, f);
  const fill = smooth(1.8, 2.5, f);
  const fan = smooth(2.4, 3.05, f);
  const saved = (12.5 * fill).toFixed(2);
  const stamps = Math.round(5 * fill);

  const others = [
    { shop: "Sunrise Bakery (test)", saved: "R8.00", tone: "gold" as const, x: -1.1, r: -14 },
    { shop: "Kasi Coffee (test)", stamps: { have: 7, of: 9 }, tone: "plum" as const, x: -0.55, r: -7 },
    { shop: "Village Greens (test)", saved: "R10.00", tone: "white" as const, x: 0.55, r: 7 },
  ];

  return (
    <section ref={section} id="how-it-works" className={styles.section} aria-labelledby="scroller-title">
      <div className={styles.sticky}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.copy}>
            <h2 id="scroller-title" className={styles.h2}>
              <span className={styles.light}>How</span> it works
            </h2>
            <ol className={styles.steps}>
              {STEPS.map((s, i) => (
                <li key={s.title} className={i === step ? styles.active : ""} aria-current={i === step ? "step" : undefined}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>

          <div className={styles.stage} aria-hidden="true">
            {others.map((o, i) => (
              <div
                key={o.shop}
                className={styles.other}
                style={{
                  opacity: fan,
                  transform: `translateX(${o.x * 100 * fan}%) translateY(${(1 - fan) * 6 + Math.abs(o.x) * 6 * fan}%) rotate(${o.r * fan}deg) scale(${0.86 + 0.02 * i})`,
                }}
              >
                <ZdCard shop={o.shop} saved={o.saved} stamps={o.stamps} tone={o.tone} />
              </div>
            ))}

            <div className={styles.main} style={{ transform: `translateY(${-4 * fan}%) scale(${1 - 0.04 * fan})` }}>
              <div className={styles.flipper} style={{ transform: `rotateY(${flip * 180}deg)` }}>
                <div className={styles.front}>
                  <ZdCard shop="Corner Store (test)" saved={`R${saved}`} stamps={{ have: stamps, of: 9 }} sheen />
                </div>
                <div className={styles.back}>
                  <ZdCard shop="Corner Store (test)" side="back" />
                </div>
              </div>
              <span className={styles.voucher} style={{ opacity: 1 - smooth(0.4, 0.7, f), transform: `translateY(${smooth(0.4, 0.7, f) * -10}px) rotate(4deg)` }}>
                Welcome: R10.00 off your first R30
              </span>
              <span className={styles.toast} style={{ opacity: smooth(2.0, 2.3, f) - fan }}>
                +R6.00 saved · Corner Store
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
