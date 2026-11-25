import Link from "next/link";
import styles from "./SiteNav.module.css";

// Top navigation shared by the "for people" and "for businesses" pages.
// `showConcept` adds the small "Concept" pill used on the business page.
export default function SiteNav({ showConcept = false }: { showConcept?: boolean }) {
  return (
    <header className={styles.nav}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo} aria-label="Zdrawer home">
          <span className={styles.z}>Z</span>drawer
        </Link>
        <span className={styles.divider} aria-hidden="true" />
        <nav className={styles.links} aria-label="Main">
          <Link href="/">For people</Link>
          <Link href="/business">For businesses</Link>
          <Link href="/business#how-it-works">How it works</Link>
        </nav>
        {showConcept && <span className={styles.concept}>Concept</span>}
      </div>
    </header>
  );
}
