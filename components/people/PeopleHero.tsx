import Image from "next/image";
import Link from "next/link";
import art from "@/public/photos/people-hero-iridescent.jpg";
import { Arrow } from "./Hero";
import styles from "./PeopleHero.module.css";

// "/people" section 1: the approved Iridescent Rewards board (Phiwe re-shared it 25 Nov) as the hero art:
// a hand holding a phone with the card in its browser, floating labels and pearlescent cards.
// The art is a crop of that generated board; the address bar in it is illustrative.
export default function PeopleHero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy} data-enter>
          <h1 className={styles.title}>
            <span className={styles.light}>Keep your rewards</span> <span className={styles.accent}>together.</span>
          </h1>
          <p className={styles.lead}>
            One digital card for every local shop you love. Join with your phone number, save every time you pay
            and keep it all in one place.
          </p>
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

        <div className={styles.art}>
          <Image
            src={art}
            alt="A hand holding a phone showing a Corner Store rewards card with R12.50 saved and 5 of 9 stamps, with pearlescent cards below"
            priority
            sizes="(max-width: 900px) 90vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
