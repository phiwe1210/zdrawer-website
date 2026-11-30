import Image from "next/image";
import art from "@/public/photos/people-hero-cards-periwinkle.png";
import styles from "./PeopleHero.module.css";

// "/people" section 1. Art (Phiwe, 30 Nov: "lets use this image for the header on the peoples page"):
// a clean image with no text on the cards (purple coffee, white shop, yellow bakery) and a hand holding a
// phone with 5 ticks, made in ChatGPT (source: Visuals/Design Sessions/2026-11-30 Profile Page/
// reward-cards-clean-high-quality.png, 1899 x 828). Then v2 (Phiwe, 30 Nov: "please use the image that i have
// given you"): the bakery card is periwinkle instead of yellow (reward-cards-periwinkle-v2.png, 1899 x 828).
// Its flat background #E6E5FD is also the section colour,
// so the photo edges disappear. The cards and hand fill the right of the image; the copy sits on the left.
export default function PeopleHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.art}>
        <Image
          src={art}
          alt="Three rewards cards, a coffee card, a shop card and a bakery card, beside a hand holding a phone showing five stamps ticked"
          priority
          fill
          quality={90}
          sizes="(max-width: 1150px) 100vw, min(100vw, 1899px)"
        />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy} data-enter>
          <h1 className={styles.title}>
            <span className={styles.light}>Keep your rewards</span> <span className={styles.accent}>together.</span>
          </h1>
          <p className={styles.lead}>Earn rewards at your favourite local shops and keep them together on your phone.</p>
          {/* "No app / No PIN / No ID number" row removed (Phiwe, 30 Nov): Zdrawer will have an app and sign-up may use a one-time code and ID. */}
        </div>
      </div>
    </section>
  );
}
