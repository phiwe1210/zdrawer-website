import Image from "next/image";
import cafe from "@/public/photos/cafe-counter-wide.jpg";
import styles from "./Sections.module.css";

// For people page sections (rebuilt 25 Nov after Phiwe's review): the deal and the neighbourhood photo.
// All people are generated placeholders.

export function PhotoBand() {
  return (
    <section className={styles.photoBand} aria-labelledby="street-title">
      <Image src={cafe} alt="A customer and a café owner laughing across the counter" fill sizes="100vw" />
      <div className={`container ${styles.photoCopy}`}>
        <h2 id="street-title" className={styles.photoTitle}>
          <span className={styles.lightW}>Made for the shops</span> on your street.
        </h2>
        <a href="#talk" className="btn btnGold">
          Ask your shop about Zdrawer
        </a>
      </div>
    </section>
  );
}

export function Deal() {
  const never = ["Sell your details", "Keep what you bought", "Price you differently", "Ask for your ID number"];
  return (
    <section id="deal" className={styles.dealDark} aria-labelledby="deal-title">
      <div className={`container ${styles.dealGrid}`}>
        <div className={styles.dealLeft}>
          <PromiseBadge />
          <h2 id="deal-title" className={styles.dealTitle}>
            <span className={styles.lightW}>Your number.</span> Nothing else.
          </h2>
        </div>
        <dl className={styles.dealList}>
          <div>
            <dt>You give</dt>
            <dd>Your phone number</dd>
          </div>
          <div>
            <dt>You get</dt>
            <dd>Rands off at the till</dd>
          </div>
          <div>
            <dt>We never</dt>
            <dd className={styles.neverList}>{never.join(" · ")}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

/* ---------- small drawn pieces ---------- */

// The round promise badge (brief §6): amber ring with text running round it, dark centre.
function PromiseBadge() {
  return (
    <svg className={styles.badge} viewBox="0 0 160 160" role="img" aria-label="No app, no card, no PIN, no ID number">
      <defs>
        <path id="ring" d="M80 80m-58 0a58 58 0 1 1 116 0a58 58 0 1 1-116 0" />
      </defs>
      <circle cx="80" cy="80" r="78" fill="var(--zd-gold)" />
      <circle cx="80" cy="80" r="44" fill="#121214" />
      <text fontSize="11.5" fontWeight="800" letterSpacing="1.1" fill="#121214">
        <textPath href="#ring">NO APP · NO CARD · NO PIN · NO ID NUMBER ·</textPath>
      </text>
      <g transform="translate(64 66)" aria-hidden="true">
        <rect x="0" y="0" width="32" height="9" rx="3.5" fill="var(--zd-purple)" opacity="0.6" />
        <rect x="0" y="11" width="32" height="16" rx="4.5" fill="var(--zd-purple)" />
        <rect x="10" y="17" width="12" height="3.5" rx="1.75" fill="var(--zd-gold)" />
      </g>
    </svg>
  );
}
