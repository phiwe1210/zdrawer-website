import SampleQr from "@/components/brand/SampleQr";
import styles from "./HowItWorks.module.css";

// /business section 3: three steps, each with a small picture of that moment.
export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section} aria-labelledby="how-title">
      <div className="container">
        <header className={styles.head}>
          <p className={styles.kicker}>How it works</p>
          <h2 id="how-title" className={styles.title}>
            Up and running <span>in an afternoon.</span>
          </h2>
        </header>

        <ol className={styles.steps}>
          <li className={styles.step}>
            <div className={styles.visual} aria-hidden="true">
              <div className={styles.form}>
                <span className={styles.formLabel}>Business name</span>
                <span className={styles.formInput}>Kasi Coffee</span>
                <span className={styles.formLabel}>Reward</span>
                <span className={styles.formInput}>
                  Free coffee <i>after 8 visits</i>
                </span>
              </div>
            </div>
            <span className={styles.num}>01</span>
            <h3>Set up your programme</h3>
            <p>Name your programme and choose the reward. You get a QR code to put on your counter.</p>
          </li>

          <li className={styles.step}>
            <div className={styles.visual} aria-hidden="true">
              <div className={styles.stand}>
                <span>Scan to join</span>
                <SampleQr className={styles.qr} />
                <b>Kasi Coffee</b>
              </div>
            </div>
            <span className={styles.num}>02</span>
            <h3>Customers join at the counter</h3>
            <p>They scan your QR or give their phone number. Their card appears on their phone straight away.</p>
          </li>

          <li className={styles.step}>
            <div className={styles.visual} aria-hidden="true">
              <div className={styles.stampCard}>
                <span className={styles.scName}>Kasi Coffee</span>
                <span className={styles.scCount}>7 of 8 visits</span>
                <span className={styles.scDots}>
                  {Array.from({ length: 8 }, (_, i) => (
                    <i key={i} className={i < 7 ? styles.on : ""} />
                  ))}
                </span>
              </div>
              <span className={styles.plus}>+1 visit</span>
            </div>
            <span className={styles.num}>03</span>
            <h3>Reward every return</h3>
            <p>Record each visit in a tap. When the card is full, they get the reward and you see who your regulars are.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
