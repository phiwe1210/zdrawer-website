import Image from "next/image";
import Link from "next/link";
import ShopCard from "@/components/brand/ShopCard";
import TiltCard from "@/components/brand/TiltCard";
import hand from "@/public/photos/people-hand-swirl.jpg";
import { Arrow } from "./Hero";
import styles from "./PeopleHero.module.css";

// "/people" section 1 (Phiwe's reference, 25 Nov): the hand holding the phone with the light swirl
// (generated photo on our plum) and three shop cards stacked beside it. The cards are live HTML, so
// they tilt in 3D under the cursor. Fictional shops.
export default function PeopleHero() {
  return (
    <section className={styles.hero}>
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

        <div className={styles.art}>
          <div className={styles.hand}>
            <Image
              src={hand}
              alt="A hand holding a phone showing a Corner Store card with 5 of 9 stamps and R12.50 saved, circled by a glowing light"
              priority
              fill
              sizes="(max-width: 900px) 90vw, 50vw"
            />
          </div>
          <div className={styles.cards}>
            <TiltCard className={`${styles.card} ${styles.k1}`} max={10}>
              <ShopCard shop="Kasi Coffee" icon="cup" tone="purple" />
            </TiltCard>
            <TiltCard className={`${styles.card} ${styles.k2}`} max={10}>
              <ShopCard shop="Corner Store" icon="store" tone="white" />
            </TiltCard>
            <TiltCard className={`${styles.card} ${styles.k3}`} max={10}>
              <ShopCard shop="Sunrise Bakery" icon="croissant" tone="gold" />
            </TiltCard>
          </div>
        </div>
      </div>
    </section>
  );
}
