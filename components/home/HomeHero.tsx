import Link from "next/link";
import ZdCard from "@/components/brand/ZdCard";
import { Arrow } from "@/components/people/Hero";
import styles from "./HomeHero.module.css";

// "/" section 1: what Zdrawer is, and a door for each side (Floating Cards reference). Fictional shops.
export default function HomeHero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy} data-enter>
          <h1 className={styles.title}>
            <span className={styles.light}>Rewards for the shops</span> <span className={styles.accent}>on your street.</span>
          </h1>
          <p className={styles.lead}>
            Zdrawer helps small South African shops reward the customers who keep coming back. Shops pick a simple
            programme. Customers join with a phone number and see their savings in rands.
          </p>
          <div className={styles.paths}>
            <Link href="/people" className={styles.path}>
              <span className={styles.pathSmall}>I shop locally</span>
              <span className={styles.pathBig}>
                For people <Arrow />
              </span>
            </Link>
            <Link href="/business" className={`${styles.path} ${styles.pathGold}`}>
              <span className={styles.pathSmall}>I run a shop</span>
              <span className={styles.pathBig}>
                For businesses <Arrow />
              </span>
            </Link>
          </div>
        </div>

        <div className={styles.art} aria-hidden="true">
          <ZdCard shop="Sunrise Bakery (test)" saved="R8.00" tone="gold" className={`${styles.card} ${styles.c1}`} />
          <ZdCard shop="Village Greens (test)" saved="R10.00" tone="white" className={`${styles.card} ${styles.c2}`} />
          <ZdCard shop="Kasi Coffee (test)" stamps={{ have: 5, of: 9 }} sheen className={`${styles.card} ${styles.c3}`} />
        </div>
      </div>
    </section>
  );
}
