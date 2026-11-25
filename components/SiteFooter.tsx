import Link from "next/link";
import { Arrow } from "@/components/people/Hero";
import styles from "./SiteFooter.module.css";

// Closing call to action + footer, shared by both pages.
// [TO CONFIRM] The contact address and social handles are placeholders until Phiwe and the founder confirm them.
const CONTACT = "mailto:hello@zdrawer.example?subject=Rewards%20programme%20for%20my%20business";

const socials = [
  {
    label: "Zdrawer on Instagram",
    icon: (
      <>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
      </>
    ),
  },
  {
    label: "Zdrawer on Facebook",
    icon: <path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5z" />,
  },
  {
    label: "Zdrawer on TikTok",
    icon: <path d="M14 3.5v11a3.5 3.5 0 1 1-3.5-3.5M14 3.5c.4 2.6 2.2 4.4 5 4.6" />,
  },
  {
    label: "Zdrawer on WhatsApp",
    icon: (
      <>
        <path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.6z" />
        <path d="M9.3 8.6c.2-.4.6-.4.8 0l.6 1.3c.1.3 0 .5-.2.7l-.4.4c.5 1.1 1.4 2 2.5 2.5l.4-.4c.2-.2.5-.3.7-.2l1.3.6c.4.2.4.6 0 .8-1.6 1-5-1.4-5.9-3.9-.2-.7-.1-1.3.2-1.8z" />
      </>
    ),
  },
];

export default function SiteFooter({ audience = "business" }: { audience?: "business" | "people" }) {
  const year = 2026;
  return (
    <footer className={styles.footer}>
      <section id="talk" className={`container ${styles.cta}`} aria-labelledby="talk-title">
        <h2 id="talk-title" className={styles.ctaTitle}>
          Talk to <span>us.</span>
        </h2>
        <p className={styles.ctaText}>
          {audience === "people"
            ? "Want Zdrawer at a shop you love, or have thoughts on what we're building? We'd like to hear from you."
            : "Run a café, salon, spaza or bakery? We're looking for our first local businesses to shape Zdrawer with us."}
        </p>
        <a href={CONTACT} className="btn btnGold">
          Talk to us <Arrow />
        </a>
      </section>

      <div className={`container ${styles.bottom}`}>
        <div className={styles.brandCol}>
          <Link href="/" className={styles.logo} aria-label="Zdrawer home">
            <span>Z</span>drawer
          </Link>
          <p>Digital rewards cards for South Africa&rsquo;s small businesses.</p>
        </div>

        <nav className={styles.links} aria-label="Footer">
          <div>
            <h3>Zdrawer</h3>
            <Link href="/business">For businesses</Link>
            <Link href="/">For people</Link>
            <Link href="/business#how-it-works">How it works</Link>
          </div>
          <div>
            <h3>Company</h3>
            <a href="#talk">Talk to us</a>
            <span className={styles.soon}>Privacy (coming soon)</span>
          </div>
        </nav>

        <ul className={styles.socials}>
          {socials.map((s) => (
            <li key={s.label}>
              <a href="#" aria-label={s.label}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  {s.icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>

        <p className={styles.legal}>
          © {year} Zdrawer. Concept website: all businesses, cards and people shown are fictional.
        </p>
      </div>
    </footer>
  );
}
