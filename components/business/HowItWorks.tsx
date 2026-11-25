import SampleQr from "@/components/brand/SampleQr";
import styles from "./HowItWorks.module.css";

// /business section 4: the three moments of running Zdrawer, each with a small picture of the real screen.
// All names and amounts are fictional.
export default function HowItWorks() {
  return (
    <section id="how-it-works" className={styles.section} aria-labelledby="how-title">
      <div className="container">
        <h2 id="how-title" className={styles.title}>
          Live in about <span>ten minutes.</span>
        </h2>

        <ol className={styles.steps}>
          <li className={styles.step}>
            <div className={styles.visual} aria-hidden="true">
              <div className={styles.form}>
                <span className={styles.formRow}>Instant savings</span>
                <span className={styles.formRow}>Cashback</span>
                <span className={`${styles.formRow} ${styles.formOn}`}>
                  Stamp card <i>9 stamps · free coffee</i>
                </span>
                <span className={styles.publish}>Publish</span>
              </div>
            </div>
            <h3>Choose and publish</h3>
            <p>Pick one of four programmes, set the numbers and tick that you&rsquo;ll honour the rewards as offered.</p>
          </li>

          <li className={styles.step}>
            <div className={styles.visual} aria-hidden="true">
              <div className={styles.stand}>
                <span>Scan to join</span>
                <SampleQr className={styles.qr} />
                <b>Kasi Coffee (test)</b>
                <small>Demo QR</small>
              </div>
            </div>
            <h3>Customers join at the counter</h3>
            <p>They scan the QR on your counter poster and join with their phone number. No app, no PIN, no ID.</p>
          </li>

          <li className={styles.step}>
            <div className={styles.visual} aria-hidden="true">
              <div className={styles.sale}>
                <span className={styles.strip}>
                  <b>Thandi · …123</b> R12.50 saved
                </span>
                <span className={styles.use}>
                  Use R10.00 saved now?
                  <span className={styles.pair}>
                    <i className={styles.pairOn}>Use</i>
                    <i>Hold</i>
                  </span>
                </span>
                <span className={styles.charge}>
                  Charge <b>R140.00</b>
                </span>
              </div>
            </div>
            <h3>Serve every visit</h3>
            <p>Find the customer, enter the bill and save. Zdrawer works out the reward and tells you what to say.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
