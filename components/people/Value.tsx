import Image from "next/image";
import ZdCard from "@/components/brand/ZdCard";
import cafe from "@/public/photos/people-cafe-phone.jpg";
import woman from "@/public/photos/people-woman-phone.jpg";
import styles from "./Value.module.css";

// "/people" section 2: the value for customers (Phiwe, 25 Nov): save every time you pay, earn cashback,
// keep your rewards in one place. Photos are generated placeholders; shops and amounts are fictional.
export default function Value() {
  return (
    <section id="value" className={styles.section} aria-labelledby="value-title">
      <div className="container">
        <h2 id="value-title" className={styles.title}>
          <span className={styles.light}>More back from</span> the shops you love.
        </h2>

        <div className={styles.grid}>
          <article className={styles.item}>
            <div className={styles.media}>
              <Image src={cafe} alt="A customer showing his Kasi Coffee card on his phone at the counter" fill sizes="(max-width: 900px) 100vw, 33vw" />
              <span className={`${styles.pill} ${styles.pillGold}`}>R10.00 off today</span>
            </div>
            <h3>Save every time you pay</h3>
            <p>Show your card or give your number at the till. Rands come off or go into your savings, every visit.</p>
          </article>

          <article className={styles.item}>
            <div className={styles.media}>
              <Image src={woman} alt="A smiling woman holding up her phone with R12.50 saved on her card" fill sizes="(max-width: 900px) 100vw, 33vw" />
              <span className={styles.pill}>+R5.00 cashback</span>
            </div>
            <h3>Earn cashback in rands</h3>
            <p>Real money back, not points. Use it from R5, and it never expires, even if you don&rsquo;t visit for a while.</p>
          </article>

          <article className={styles.item}>
            <div className={`${styles.media} ${styles.fanGround}`} aria-hidden="true">
              <div className={styles.fan}>
                <ZdCard shop="Village Greens (test)" saved="R10.00" tone="white" className={`${styles.fc} ${styles.f1}`} />
                <ZdCard shop="Sunrise Bakery (test)" saved="R8.00" tone="gold" className={`${styles.fc} ${styles.f2}`} />
                <ZdCard shop="Kasi Coffee (test)" stamps={{ have: 5, of: 9 }} tone="plum" className={`${styles.fc} ${styles.f3}`} />
                <ZdCard shop="Corner Store (test)" saved="R12.50" sheen className={`${styles.fc} ${styles.f4}`} />
              </div>
            </div>
            <h3>All your rewards in one place</h3>
            <p>Every shop you join adds its card to your drawer. Only you see them all; a shop only sees its own.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
