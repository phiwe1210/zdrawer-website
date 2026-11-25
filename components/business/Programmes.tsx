import ProgrammePreview from "./ProgrammePreview";
import styles from "./Programmes.module.css";

// /business section 2: the programme setup preview (For businesses reference: "a clear programme setup preview").
export default function Programmes() {
  return (
    <section id="programmes" className={styles.section} aria-labelledby="programmes-title">
      <div className="container">
        <header className={styles.head}>
          <h2 id="programmes-title" className={styles.title}>
            Pick a programme your customers <span>already know.</span>
          </h2>
          <p className={styles.lead}>
            Four ready-made programmes, each modelled on one South Africans use every week. Choose one, set the
            numbers and see exactly what a customer gets.
          </p>
        </header>
        <ProgrammePreview />
      </div>
    </section>
  );
}
