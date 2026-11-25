import Image from "next/image";
import ZdCard from "@/components/brand/ZdCard";
import TiltCard from "@/components/brand/TiltCard";
import SampleQr from "@/components/brand/SampleQr";
import cafeWide from "@/public/photos/people-cafe-wide.jpg";
import styles from "./Sections.module.css";

// For people sections added 25 Nov (Phiwe replaced "Your number" and "Made for the shops on your street"):
// 1. CafeBand: full-bleed photo from Phiwe's mock-up (reference 18, regenerated without baked-in text).
// 2. Promise: "Your number. Nothing else." rebuilt in the style of the purple card-machine ad
//    (reference 19): purple ground, soft circles and light streaks, a checklist, a join QR, a 3D card.
// People are generated placeholders; shops are fictional; the QR is a labelled demo.

export function CafeBand() {
  return (
    <section className={styles.cafe} aria-labelledby="cafe-title">
      <Image src={cafeWide} alt="Three friends laughing at an outdoor café while one shows his rewards on his phone" fill sizes="100vw" />
      <div className={`container ${styles.cafeInner}`}>
        <h2 id="cafe-title" className={styles.cafeTitle}>
          <span className={styles.lightW}>Your local,</span> <span className={styles.underline}>rewarded.</span>
        </h2>
        <p className={styles.cafeLead}>
          Coffee with friends, bread on the way home, airtime at the spaza. Every visit adds up.
        </p>
        <a href="#talk" className="btn btnGold">
          Ask your shop about Zdrawer
        </a>
      </div>
    </section>
  );
}

export function NumberPromise() {
  const checks = [
    { k: "You give", v: "your phone number" },
    { k: "You get", v: "rands off at the till" },
    { k: "We never", v: "sell your details, track what you buy or ask for ID" },
  ];
  return (
    <section id="deal" className={styles.promise} aria-labelledby="deal-title">
      <span className={`${styles.blob} ${styles.b1}`} aria-hidden="true" />
      <span className={`${styles.blob} ${styles.b2}`} aria-hidden="true" />
      <span className={`${styles.blob} ${styles.b3}`} aria-hidden="true" />
      <span className={`${styles.streak} ${styles.s1}`} aria-hidden="true" />
      <span className={`${styles.streak} ${styles.s2}`} aria-hidden="true" />

      <div className={`container ${styles.promiseInner}`}>
        <div className={styles.promiseCopy}>
          <h2 id="deal-title" className={styles.promiseTitle}>
            <span className={styles.lightW}>Your number.</span> Nothing else.
          </h2>
          <ul className={styles.checks}>
            {checks.map((c) => (
              <li key={c.k}>
                <Check />
                <span>
                  <b>{c.k}</b> {c.v}
                </span>
              </li>
            ))}
          </ul>
          <div className={styles.join}>
            <SampleQr className={styles.joinQr} />
            <p>
              <b>Scan at the counter to join</b>
              No app, no card, no PIN, no ID number. Demo QR.
            </p>
          </div>
        </div>

        <div className={styles.promiseArt} aria-hidden="true">
          <TiltCard className={styles.qrCard} max={12}>
            <ZdCard shop="Corner Store (test)" side="back" />
          </TiltCard>
          <TiltCard className={styles.frontCard} max={12}>
            <ZdCard shop="Corner Store (test)" saved="R12.50" stamps={{ have: 5, of: 9 }} sheen />
          </TiltCard>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg className={styles.check} viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="9" />
      <path d="M6 10.5l2.6 2.5L14 7.5" />
    </svg>
  );
}
