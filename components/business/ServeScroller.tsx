"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ServeScroller.module.css";

// /business section 3: serving a customer, told by the merchant's own screen as you scroll
// (same pattern as the approved How it works). MVP brief screens 10–13: Find → Join → Sale → Result.
// Example: Save now and later (3% back + R10 off at R200). Bill R210 → R10 off → charge R200 → +R6.00.
// All names and numbers are fictional.

const STEPS = [
  { title: "Find the customer", text: "Scan their card or type their number. We read it back so the right person gets the reward." },
  { title: "Join them in the sale", text: "New customer? Three short lines, two ticks and they're in. Messages stay off unless they choose." },
  { title: "Enter the bill", text: "Zdrawer applies the reward and shows exactly what to charge." },
  { title: "Save and tell them", text: "They see their savings in rands. You see who came back." },
];

const clamp = (x: number) => Math.min(1, Math.max(0, x));

export default function ServeScroller() {
  const section = useRef<HTMLElement>(null);
  const [f, setF] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = section.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      setF((travel > 0 ? clamp(-r.top / travel) : 0) * 3.4 - 0.2);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  const step = Math.min(3, Math.max(0, Math.round(f)));

  // Each screen slides in from the right and out to the left as the scroll passes it.
  const screen = (i: number) => {
    const d = f - i; // 0 = centred
    const vis = clamp(1 - Math.abs(d) * 1.6);
    return {
      opacity: vis,
      transform: `translateX(${Math.max(-1, Math.min(1, -d)) * 18}%) scale(${0.96 + 0.04 * vis})`,
      pointerEvents: "none" as const,
    };
  };

  return (
    <section ref={section} id="serve" className={styles.section} aria-labelledby="serve-title">
      <div className={styles.sticky}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.copy}>
            <h2 id="serve-title" className={styles.h2}>
              <span className={styles.light}>Serve a customer</span> in seconds.
            </h2>
            <ol className={styles.steps}>
              {STEPS.map((s, i) => (
                <li key={s.title} className={i === step ? styles.active : ""} aria-current={i === step ? "step" : undefined}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
            <p className={styles.yours}>Your customers are yours: download your list any time.</p>
          </div>

          <div className={styles.device} aria-hidden="true">
            <div className={styles.bar}>
              <b>Kasi Coffee (test)</b>
              <span>Serve</span>
            </div>
            <div className={styles.screens}>
              {/* 1. Find */}
              <div className={styles.screen} style={screen(0)}>
                <span className={styles.big}>Scan card QR</span>
                <span className={styles.or}>or type their number</span>
                <span className={styles.input}>082 555 0123</span>
                <span className={styles.readback}>
                  082 555 0123, correct?
                  <span className={styles.pair}>
                    <i className={styles.on}>Yes</i>
                    <i>No</i>
                  </span>
                </span>
                <span className={styles.note}>Not a member yet → Join now</span>
              </div>

              {/* 2. Join */}
              <div className={styles.screen} style={screen(1)}>
                <span className={styles.label}>Say to the customer</span>
                <span className={styles.script}>
                  We keep your number and visits only for your rewards here. We never sell it. You can leave any time.
                </span>
                <span className={styles.tick}>
                  <i><Check /></i> Customer agreed
                </span>
                <span className={styles.tick}>
                  <i><Check /></i> 18 or older
                </span>
                <span className={`${styles.tick} ${styles.off}`}>
                  <i /> Messages (off)
                </span>
                <span className={styles.big}>Join and go to sale</span>
              </div>

              {/* 3. Sale */}
              <div className={styles.screen} style={screen(2)}>
                <span className={styles.member}>
                  <b>Thandi · …123</b> New member · R0.00 saved
                </span>
                <span className={styles.row}>
                  Bill total <b>R210.00</b>
                </span>
                <span className={styles.row}>
                  R10 off when you spend R200 <b className={styles.minus}>−R10.00</b>
                </span>
                <span className={styles.charge}>
                  Charge <b>R200.00</b>
                </span>
                <span className={styles.pair}>
                  <i className={styles.on}>Cash</i>
                  <i>Card</i>
                </span>
                <span className={styles.big}>Save</span>
              </div>

              {/* 4. Result */}
              <div className={styles.screen} style={screen(3)}>
                <span className={styles.result}>+R6.00 saved</span>
                <span className={styles.label}>Tell Thandi</span>
                <span className={styles.script}>
                  “You saved R10.00 today, and you have R6.00 for next time. It never expires.”
                </span>
                <span className={styles.big}>Serve the next customer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
