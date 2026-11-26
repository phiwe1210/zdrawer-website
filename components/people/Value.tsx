import Image from "next/image";
import ZdCard from "@/components/brand/ZdCard";
import TiltCard from "@/components/brand/TiltCard";
import friends from "@/public/photos/people-friends-rewards.jpg";
import woman from "@/public/photos/people-woman-rewards.jpg";
import phoneEye from "@/public/photos/people-phone-eye.jpg";
import cheek from "@/public/photos/circle-phone-cheek.jpg";
import sunHat from "@/public/photos/circle-sun-hat.jpg";
import styles from "./Value.module.css";

// "/people" value, split in two after Phiwe's target layout (reference 15, 25 Nov):
// 1. a white row: the headline (gold underline) and two photos (save every time you pay · earn cashback);
//    photos extracted from Phiwe's mock-up (reference 18, 25 Nov)
// 2. a full-width purple band: a person holding up their card, "All your rewards in one place."
//    and three fanned cards that tilt in 3D under the cursor.
// Photos are generated placeholders; shops and amounts are fictional.
export default function Value() {
  return (
    <section id="value" className={styles.row} aria-labelledby="value-title">
      <div className={`container ${styles.rowInner}`}>
        <div className={styles.lead}>
          <h2 id="value-title" className={styles.title}>
            <span className={styles.light}>More back from</span> <span className={styles.underline}>the shops you love.</span>
          </h2>
          {/* Circular cut-outs (Phiwe, 25 Nov: "maybe circular shapes somewhere") */}
          <div className={styles.circles} aria-hidden="true">
            <span className={`${styles.circle} ${styles.c1}`}>
              <Image src={cheek} alt="" fill sizes="10rem" />
            </span>
            <span className={`${styles.circle} ${styles.c2}`}>
              <Image src={sunHat} alt="" fill sizes="8rem" />
            </span>
            <span className={styles.ring} />
          </div>
        </div>

        <figure className={styles.photo}>
          <div className={styles.media}>
            <Image src={friends} alt="Three friends laughing at a café while one shows his Zdrawer rewards on his phone" fill sizes="(max-width: 900px) 100vw, 34vw" />
            <span className={`${styles.pill} ${styles.pillGold}`}>R10.00 off today</span>
          </div>
          <figcaption>
            <b>Save every time you pay.</b> Show your card or give your number at the till.
          </figcaption>
        </figure>

        <figure className={styles.photo}>
          <div className={styles.media}>
            <Image src={woman} alt="A smiling woman holding up her phone showing her Zdrawer rewards" fill sizes="(max-width: 900px) 100vw, 34vw" />
            <span className={styles.pill}>+R5.00 cashback</span>
          </div>
          <figcaption>
            <b>Earn cashback in rands.</b> Real money back, usable from R5. It never expires.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

// "/people" closing band (Phiwe, 26 Nov: moved to just before the footer): a person holding up their card,
// "All your rewards in one place." and three fanned cards that tilt in 3D under the cursor.
export function OnePlaceBand() {
  return (
    <section className={styles.band} aria-labelledby="one-place-title">
      <div className={styles.bandPhoto}>
        <Image src={phoneEye} alt="A young man holding his phone up over one eye, showing his Kasi Coffee card" fill sizes="(max-width: 900px) 100vw, 36vw" />
      </div>

      <div className={`container ${styles.bandInner}`}>
        <div className={styles.bandCopy}>
          <h2 id="one-place-title" className={styles.bandTitle}>
            All your rewards <span>in one place.</span>
          </h2>
          <p>Keep every local shop&rsquo;s card together on your phone. Only you see them all.</p>
        </div>

        <div className={styles.fan}>
          <svg className={styles.rings} viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="150" />
            <circle cx="200" cy="200" r="190" />
            <path d="M300 40 q36 18 44 58" />
            <path d="M338 90 l6 9 l4 -11" />
          </svg>
          <TiltCard className={`${styles.fc} ${styles.f1}`}>
            <ZdCard shop="Kasi Coffee (test)" stamps={{ have: 4, of: 9 }} tone="white" />
          </TiltCard>
          <TiltCard className={`${styles.fc} ${styles.f2}`}>
            <ZdCard shop="Sunrise Bakery (test)" saved="R8.00" tone="plum" sheen />
          </TiltCard>
          <TiltCard className={`${styles.fc} ${styles.f3}`}>
            <ZdCard shop="Corner Store (test)" saved="R12.50" tone="gold" />
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
