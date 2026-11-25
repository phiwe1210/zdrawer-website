"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./SiteNav.module.css";

// Top navigation shared by both pages: a solid black bar that stays at the top (Phiwe's reference, 25 Nov). `showConcept` adds the small "Concept" pill used on the business page.
export default function SiteNav({ showConcept = false }: { showConcept?: boolean }) {
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const on = () => setFloating(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`${styles.nav} ${floating ? styles.floating : ""}`}>
      <div className="container">
        <div className={styles.inner}>
          <Link href="/" className={styles.logo} aria-label="Zdrawer home">
            <span>
              <span className={styles.z}>Z</span>drawer
            </span>
          </Link>
          <span className={styles.divider} aria-hidden="true" />
          <nav className={styles.links} aria-label="Main">
            <Link href="/">For people</Link>
            <Link href="/business">For businesses</Link>
            <Link href="/#how-it-works" className={styles.how}>
              How it works
            </Link>
          </nav>
          {showConcept && <span className={styles.concept}>Concept</span>}
        </div>
      </div>
    </header>
  );
}
