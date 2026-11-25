"use client";

import { useState } from "react";
import ZdCard from "@/components/brand/ZdCard";
import styles from "./PhoneCard.module.css";

// The customer's card in a mobile browser (Iridescent Rewards reference). Tap the card to flip it to
// the member QR, as in MVP brief screen 16. The QR is a labelled demo. All data is fictional.
export default function PhoneCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={styles.scene}>
      <div className={styles.phone}>
        <div className={styles.bar} aria-hidden="true">
          <span className={styles.url}>zdrawer · My card</span>
        </div>
        <div className={styles.screen}>
          <button
            type="button"
            className={`${styles.flip} ${flipped ? styles.flipped : ""}`}
            onClick={() => setFlipped((f) => !f)}
            aria-pressed={flipped}
            aria-label={flipped ? "Show the front of the card" : "Flip the card to show the member QR"}
          >
            <span className={styles.front}>
              <ZdCard shop="Corner Store (test)" saved="R12.50" stamps={{ have: 5, of: 9 }} />
            </span>
            <span className={styles.back}>
              <ZdCard shop="Corner Store (test)" side="back" />
            </span>
          </button>
          <p className={styles.hint} aria-hidden="true">
            {flipped ? "Tap to see your savings" : "Tap the card for your QR"}
          </p>
        </div>
      </div>

      <span className={`${styles.label} ${styles.l1}`} aria-hidden="true">
        5 of 9 stamps
      </span>
      <span className={`${styles.label} ${styles.l2}`} aria-hidden="true">
        No app needed
      </span>
    </div>
  );
}
