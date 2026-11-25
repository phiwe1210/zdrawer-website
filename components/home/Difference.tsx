import styles from "./Difference.module.css";

// "/" section 3: the promise from the MVP brief (instant, simple, minimal data, never sold),
// set as large editorial lines rather than a grid of boxes.
const LINES = [
  { big: "Savings in rands", small: "Usable from R5, shown as money, not points." },
  { big: "Nothing expires", small: "Even if you don't visit for a while." },
  { big: "No tiers, no small print", small: "No “only on Fridays”, no lucky draws." },
  { big: "Never sold", small: "Just your phone number, kept only for your rewards." },
];

export default function Difference() {
  return (
    <section className={styles.section} aria-labelledby="diff-title">
      <div className={`container ${styles.inner}`}>
        <h2 id="diff-title" className={styles.title}>
          <span className={styles.light}>Honest rewards,</span> made simple.
        </h2>
        <ul className={styles.list}>
          {LINES.map((l) => (
            <li key={l.big}>
              <span className={styles.big}>{l.big}</span>
              <span className={styles.small}>{l.small}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
