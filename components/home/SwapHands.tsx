import Image from "next/image";
import hands from "@/public/photos/swap-hands.jpg";
import styles from "./SwapHands.module.css";

// "/" section 4: the future swap concept, built from the approved concept image
// (Visuals/Design Sessions/2026-11-25 Swap Hands Concept v01). Generated photo, fictional shops.
export default function SwapHands() {
  return (
    <section className={styles.section} aria-labelledby="swap-title">
      <div className={styles.photo}>
        <Image src={hands} alt="Two hands about to swap a Village Greens card and a Sunrise Bakery card" fill sizes="100vw" />
      </div>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className={styles.tag}>Future concept</span>
          <h2 id="swap-title" className={styles.title}>
            Swap rewards <span>between shops.</span>
          </h2>
          <p className={styles.lead}>Use your rewards where you need them, not just where you earned them.</p>
          <a href="#talk" className={`btn ${styles.outline}`}>
            Tell us what you think
          </a>
        </div>
      </div>
    </section>
  );
}
