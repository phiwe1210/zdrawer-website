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
          <p className={styles.lead}>
            A rewards platform for small South African shops: coffee stalls, spazas, bakeries, salons and corner
            stores. Big chains have loyalty programmes. Now the shops on your street can have one too, without the
            tiers, small print or data selling.
          </p>

          <div className={styles.sides}>
            <div>
              <h3>For shops</h3>
              <p>Pick one of four programmes people already know, set the numbers and go live in about ten minutes.</p>
            </div>
            <div>
              <h3>For customers</h3>
              <p>Join with your phone number. No app, no plastic card, no PIN, no ID number. Savings show in rands.</p>
            </div>
          </div>

          <ul className={styles.promise} aria-label="Our promise">
            <li>Savings in rands</li>
            <li>Nothing expires</li>
            <li>No tiers or small print</li>
            <li>Never sold</li>
          </ul>
        </div>

        <div className={styles.art} aria-hidden="true">
          <ZdCard shop="Sunrise Bakery (test)" saved="R8.00" tone="gold" className={`${styles.card} ${styles.c1}`} />
          <ZdCard shop="Village Greens (test)" saved="R10.00" tone="white" className={`${styles.card} ${styles.c2}`} />
          <ZdCard shop="Kasi Coffee (test)" stamps={{ have: 5, of: 9 }} sheen className={`${styles.card} ${styles.c3}`} />
        </div>
      </div>
    </section>
  );
}
