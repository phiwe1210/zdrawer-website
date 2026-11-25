import Image from "next/image";
import { Arrow } from "@/components/people/Hero";
import owner from "@/public/photos/owner-hero.jpg";
import styles from "./Hero.module.css";

// /business section 1: full-bleed photo hero with the copy over a dark plum fade (Phiwe's reference, 25 Nov).
// [PLACEHOLDER] The photo is a small crop from the approved board. Swap in Phiwe's wide reference photo,
// or the founder's real shop photography, at public/photos/owner-hero.jpg (landscape, about 1800 px wide).
export default function BusinessHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.photo}>
        <Image src={owner} alt="A smiling café owner serving at his counter" priority fill sizes="(max-width: 900px) 100vw, 60vw" />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy} data-enter>
          <h1 className={styles.title}>
            A rewards programme for <span className={styles.accent}>your business.</span>
          </h1>
          <p className={styles.lead}>Set up digital rewards and give customers a reason to come back.</p>
          <div className={styles.actions}>
            <a href="#talk" className="btn btnGold">
              Talk to us <Arrow />
            </a>
            <a href="#programmes" className={`btn btnGhost ${styles.ghost}`}>
              See the programmes
            </a>
          </div>
        </div>
      </div>

      <p className={styles.saved} aria-hidden="true">
        R12.50 saved
      </p>
    </section>
  );
}
