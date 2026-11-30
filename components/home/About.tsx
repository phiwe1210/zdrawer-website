import ZdCard from "@/components/brand/ZdCard";
import styles from "./About.module.css";

// "/" section 3: what Zdrawer is (replaces "Honest rewards, made simple", Phiwe 25 Nov).
// Source: MVP design brief §2. Fictional shops.
export default function About() {
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h2 id="about-title" className={styles.title}>
            <span className={styles.light}>What is</span> Zdrawer?
          </h2>
          {/* Section copy approved by Phiwe, 30 Nov: no named reward types, no "big chains", no list of shop types. */}
          <p className={styles.lead}>
            Zdrawer is a rewards programme for South African shops, built to be simple for you and your customers.
            Choose the reward that suits your shop from the options customers already know and love, and start
            rewarding your regulars today.
          </p>

          <div className={styles.sides}>
            <div>
              <h3>For shops</h3>
              <p>A simple way to run rewards at your counter. Pick the reward, set the rules, and Zdrawer keeps track of every visit.</p>
            </div>
            <div>
              <h3>For customers</h3>
              <p>A simple way to collect rewards from the shops you love. All your cards from different stores sit together in one drawer on your phone.</p>
            </div>
          </div>

        </div>

        <div className={styles.art} aria-hidden="true">
          <ZdCard shop="Sunrise Bakery" saved="R8.00" tone="gold" className={`${styles.card} ${styles.c1}`} />
          <ZdCard shop="Village Greens" saved="R10.00" tone="white" className={`${styles.card} ${styles.c2}`} />
          <ZdCard shop="Kasi Coffee" stamps={{ have: 5, of: 9 }} sheen className={`${styles.card} ${styles.c3}`} />
        </div>
      </div>
    </section>
  );
}
