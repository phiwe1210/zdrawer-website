import styles from "./ShopCard.module.css";

// Landscape shop rewards card (Phiwe's hero reference, 25 Nov): Zdrawer wordmark, a line icon,
// the shop name and "REWARDS" between two rules. Our palette: purple, white and gold. Fictional shops.
export type ShopIcon = "cup" | "store" | "croissant";

export default function ShopCard({ shop, icon, tone }: { shop: string; icon: ShopIcon; tone: "purple" | "white" | "gold" }) {
  return (
    <div className={styles.wrap} role="img" aria-label={`${shop} rewards card`}>
      <div className={`${styles.card} ${styles[tone]}`}>
        <span className={styles.brand}>Zdrawer</span>
        <div className={styles.body}>
          <Icon name={icon} />
          <span className={styles.name}>{shop}</span>
        </div>
        <span className={styles.rewards}>Rewards</span>
      </div>
    </div>
  );
}

function Icon({ name }: { name: ShopIcon }) {
  const p = {
    cup: (
      <>
        <path d="M8 22h24v6a10 10 0 0 1-10 10h-4A10 10 0 0 1 8 28z" />
        <path d="M32 24h3a4 4 0 0 1 0 8h-3" />
        <path d="M15 9c-2 2 2 4 0 7M20 7c-2 2 2 4 0 8M25 9c-2 2 2 4 0 7" />
      </>
    ),
    store: (
      <>
        <path d="M6 16 9 8h26l3 8" />
        <path d="M6 16c0 3 2 5 5 5s5-2 5-5c0 3 2 5 5.5 5s5.5-2 5.5-5c0 3 2 5 5 5s5-2 5-5" />
        <path d="M9 21v17h26V21" />
        <path d="M14 38V28h8v10M26 28h5v5h-5z" />
      </>
    ),
    croissant: (
      <>
        <path d="M22 12c-4 0-7 3-7 8l3 14c1 2 7 2 8 0l3-14c0-5-3-8-7-8z" fill="currentColor" stroke="none" />
        <path d="M14 18c-4 0-8 4-8 9l4 7c2 1 5 0 6-2z" fill="currentColor" stroke="none" />
        <path d="M30 18c4 0 8 4 8 9l-4 7c-2 1-5 0-6-2z" fill="currentColor" stroke="none" />
      </>
    ),
  }[name];
  return (
    <svg className={styles.icon} viewBox="0 0 44 44" aria-hidden="true">
      {p}
    </svg>
  );
}
