import Link from "next/link";
import Drawer from "@/components/brand/Drawer";
import ZdCard from "@/components/brand/ZdCard";
import Drawer3D from "./Drawer3D";
import styles from "./Hero.module.css";

// "/" section 1 (For people reference): dark opening, strong headline, the drawer of portrait cards.
// The 3D drawer opens on hover (tap on phones) and the cards rise out: the page's one authored moment.
export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy} data-enter>
          <h1 className={styles.title}>
            <span className={styles.light}>Keep your rewards</span> <span className={styles.accent}>together.</span>
          </h1>
          <p className={styles.lead}>
            One digital card for every local shop you love. Join with your phone number and see your savings in
            rands. They never expire.
          </p>
          <div className={styles.actions}>
            <Link href="/#how-it-works" className="btn btnGold">
              See how it works <Arrow />
            </Link>
            <Link href="/business" className={`btn btnGhost ${styles.ghost}`}>
              For businesses
            </Link>
          </div>
        </div>

        <div className={styles.art}>
          <Drawer3D
            fallback={
              <Drawer className={styles.drawer}>
                <ZdCard shop="Sunrise Bakery (test)" saved="R8.00" tone="gold" className={`${styles.card} ${styles.c1}`} />
                <ZdCard shop="Kasi Coffee (test)" stamps={{ have: 5, of: 9 }} tone="plum" className={`${styles.card} ${styles.c2}`} />
                <ZdCard shop="Corner Store (test)" saved="R12.50" sheen className={`${styles.card} ${styles.c3}`} />
              </Drawer>
            }
          />
        </div>
      </div>
    </section>
  );
}

export function Arrow() {
  return (
    <svg width="22" height="14" viewBox="0 0 22 14" fill="none" aria-hidden="true">
      <path d="M1 7h19M14 1l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
