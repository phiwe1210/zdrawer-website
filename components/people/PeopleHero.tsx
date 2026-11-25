import Image from "next/image";
import Link from "next/link";
import art from "@/public/photos/people-hero-cards-hand.jpg";
import { Arrow } from "./Hero";
import styles from "./PeopleHero.module.css";

// "/people" section 1: Phiwe's hero art (25 Nov): three shop cards (Kasi Coffee, Corner Store, Sunrise Bakery)
// and a hand holding a phone with Corner Store (test) on flat plum #1F0237. The copy sits on its empty left side.
export default function PeopleHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.art}>
        <Image
          src={art}
          alt="Kasi Coffee, Corner Store and Sunrise Bakery rewards cards beside a hand holding a phone showing 5 of 9 stamps and R12.50 saved"
          priority
          fill
          sizes="100vw"
        />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy} data-enter>
          <h1 className={styles.title}>
            <span className={styles.light}>Keep your rewards</span> <span className={styles.accent}>together.</span>
          </h1>
          <p className={styles.lead}>Earn rewards at your favourite local shops and keep them together on your phone.</p>
          <div className={styles.actions}>
            <Link href="/#how-it-works" className="btn btnGold">
              See how it works <Arrow />
            </Link>
            <a href="#value" className={`btn btnGhost ${styles.ghost}`}>
              What you get
            </a>
          </div>
          <ul className={styles.proof} aria-label="What you don't need">
            <li>No app</li>
            <li>No plastic card</li>
            <li>No PIN</li>
            <li>No ID number</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
