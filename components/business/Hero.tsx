import { Arrow } from "@/components/people/Hero";
import ProgrammePreview from "./ProgrammePreview";
import styles from "./Hero.module.css";

// /business section 1: the promise on the left, a programme you can actually try on the right.
export default function BusinessHero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <span className="tag" style={{ background: "var(--zd-lilac)", color: "var(--zd-ink)" }}>
            For small businesses · Concept
          </span>
          <h1 className={styles.title}>
            A rewards programme for <span className={styles.accent}>your business.</span>
          </h1>
          <p className={styles.lead}>
            Give your regulars a digital rewards card on their phone. You choose the reward, Zdrawer keeps count
            and shows you who keeps coming back.
          </p>
          <div className={styles.actions}>
            <a href="#talk" className="btn btnGold">
              Talk to us <Arrow />
            </a>
            <a href="#how-it-works" className={`btn btnGhost ${styles.ghost}`}>
              See how it works
            </a>
          </div>
          <ul className={styles.proof} aria-label="What customers don't need">
            <li>No app to download</li>
            <li>No plastic cards</li>
            <li>Works beside any till</li>
          </ul>
        </div>

        <div className={styles.art}>
          <ProgrammePreview />
        </div>
      </div>
    </section>
  );
}
