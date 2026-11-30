"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import styles from "./SiteNav.module.css";

// Top navigation: a solid black bar (Phiwe's reference, 25 Nov). Home · For people · For businesses.
// "How it works" lives on Home, so it is not a separate link.
const LINKS = [
  { href: "/", label: "Home" },
  { href: "/people", label: "For people" },
  { href: "/business", label: "For businesses" },
];

export default function SiteNav({ showConcept = false }: { showConcept?: boolean }) {
  const path = usePathname();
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
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          {showConcept && <span className={styles.concept}>Concept</span>}
          {/* Home and For businesses end with the shop sign-up (id="talk"); from For people it goes to For businesses. */}
          <a href={path === "/people" ? "/business#talk" : "#talk"} className={styles.join}>
            Join as a shop
          </a>
        </div>
      </div>
    </header>
  );
}
