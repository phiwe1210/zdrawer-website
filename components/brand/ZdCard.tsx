import SampleQr from "./SampleQr";
import styles from "./ZdCard.module.css";

// The Zdrawer digital card (MVP brief §5): one style for every shop, portrait, rounded corners,
// a periwinkle diagonal facet, a fine dot texture, the drawer mark as a soft watermark,
// an amber initial badge, the shop name, the saved amount in rands and a stamp row.
// Never on a card: chips, card numbers, bank marks or the full phone number.
// All shops, amounts and numbers are fictional.

export type ZdTone = "purple" | "gold" | "white" | "plum";

type Props = {
  shop: string;
  saved?: string; // e.g. "R12.50"
  stamps?: { have: number; of: number };
  last3?: string; // last three digits of the phone number, e.g. "123"
  tone?: ZdTone;
  side?: "front" | "back";
  sheen?: boolean; // restrained pearlescent highlight, hero artwork only
  className?: string;
  style?: React.CSSProperties;
};

export default function ZdCard({
  shop,
  saved,
  stamps,
  last3 = "123",
  tone = "purple",
  side = "front",
  sheen = false,
  className = "",
  style,
}: Props) {
  if (side === "back") {
    return (
      <div className={`${styles.card} ${className}`} style={style}>
        <div className={`${styles.face} ${styles.back}`}>
          <SampleQr className={styles.qr} />
          <span className={styles.demo}>Demo QR · not scannable</span>
          <span className={styles.backText}>Show this when you pay · or just give your number</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.card} ${className}`} style={style} role="img" aria-label={label(shop, saved, stamps)}>
      <div className={`${styles.face} ${styles[tone]}`}>
        <span className={styles.facet} aria-hidden="true" />
        <span className={styles.dots} aria-hidden="true" />
        <DrawerMark className={styles.watermark} />
        {sheen && <span className={styles.sheen} aria-hidden="true" />}

        <span className={styles.badge} aria-hidden="true">
          {shop.replace(/^the\s+/i, "").charAt(0).toUpperCase()}
        </span>
        <span className={styles.shop}>{shop}</span>
        {saved && (
          <span className={styles.saved}>
            <b>{saved}</b> saved
          </span>
        )}
        {stamps && (
          <span className={styles.stamps} aria-hidden="true">
            {Array.from({ length: stamps.of }, (_, i) => (
              <i key={i} className={i < stamps.have ? styles.on : ""} />
            ))}
          </span>
        )}
        <span className={styles.foot}>…{last3} · Zdrawer</span>
      </div>
    </div>
  );
}

function label(shop: string, saved?: string, stamps?: { have: number; of: number }) {
  const parts = [`${shop} digital rewards card`];
  if (saved) parts.push(`${saved} saved`);
  if (stamps) parts.push(`${stamps.have} of ${stamps.of} stamps`);
  return parts.join(", ");
}

// The Zdrawer mark: a rounded drawer with a short amber handle.
export function DrawerMark({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 28" aria-hidden="true">
      <rect x="2" y="2" width="28" height="8" rx="3.5" fill="currentColor" opacity="0.55" />
      <rect x="2" y="12" width="28" height="14" rx="4" fill="currentColor" />
      <rect x="11" y="17.5" width="10" height="3" rx="1.5" fill="var(--zd-gold)" />
    </svg>
  );
}
