import Link from "next/link";
import Drawer from "@/components/brand/Drawer";
import RewardCard from "@/components/brand/RewardCard";
import styles from "./Hero.module.css";

// Section 1 of the "for people" page: headline left, drawer full of cards right.
export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h1 className={styles.title}>
            Keep your rewards <span className={styles.accent}>together.</span>
          </h1>
          <p className={styles.lead}>
            A rewards wallet for everyday South Africans, with more ways for small businesses to reward their
            customers.
          </p>
          <Link href="#how-it-works" className={styles.button}>
            Explore the wallet <Arrow />
          </Link>
        </div>

        <div className={styles.art}>
          <Drawer>
            <RewardCard name={"Village\nGreens"} tone="violet" icon="leaf" className={`${styles.card} ${styles.c1}`} />
            <RewardCard name={"The\nCorner Café"} tone="lilac" icon="cup" className={`${styles.card} ${styles.c2}`} />
            <RewardCard
              name={"Neighbourhood\nBakery"}
              tone="plum"
              icon="bread"
              code="NBK · 2847"
              className={`${styles.card} ${styles.c3}`}
            />
          </Drawer>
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
