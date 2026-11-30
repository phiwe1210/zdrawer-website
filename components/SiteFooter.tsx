import Link from "next/link";
import { Arrow } from "@/components/people/Hero";
import { WA_MERCHANT } from "@/lib/lead";
import styles from "./SiteFooter.module.css";

// Closing call to action + footer, shared by both pages.
// Contact: Phiwe's WhatsApp number (decided 30 Nov). The email and social handles are still [TO CONFIRM].
export const CONTACT = WA_MERCHANT;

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

// hideCta: the For people page ends with its own call to action band, so the footer skips its
// "Talk to us." row there (Phiwe, 30 Nov). The footer links, socials and legal line stay.
export default function SiteFooter({
  audience = "business",
  hideCta = false,
}: {
  audience?: "business" | "people";
  hideCta?: boolean;
}) {
  return (
    <footer className={styles.footer}>
      <div className="container">
        {!hideCta && (
        <section id="talk" className={styles.cta} aria-labelledby="talk-title">
          <h2 id="talk-title" className={styles.ctaTitle}>
            <span className={styles.light}>Talk to</span> us.
          </h2>
          <p className={styles.ctaText}>
            {audience === "people"
              ? "Want Zdrawer at a shop you love? Tell us, or tell them."
              : "Looking for our first local shops to build Zdrawer with."}
          </p>
          <a href={CONTACT} className="btn btnGold">
            Talk to us <Arrow />
          </a>
        </section>
        )}

        <div className={styles.bottom}>
          <Link href="/" className={styles.logo} aria-label="Zdrawer home">
            <span>Z</span>drawer
          </Link>
          <nav className={styles.links} aria-label="Footer">
            <Link href="/">Home</Link>
            <Link href="/people">For people</Link>
            <Link href="/business">For businesses</Link>
            <span className={styles.soon}>Privacy (coming soon)</span>
          </nav>
          <ul className={styles.socials}>
            {/* Only WhatsApp has a real link; the other handles are [TO CONFIRM], so their icons are hidden until then. */}
            {socials.filter((s) => s.label === "Zdrawer on WhatsApp").map((s) => (
              <li key={s.label}>
                <a
                  href={s.label === "Zdrawer on WhatsApp" ? WA_MERCHANT : "#"}
                  aria-label={s.label}
                  {...(s.label === "Zdrawer on WhatsApp" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {s.icon}
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className={styles.legal}>© 2026 Zdrawer · Concept website: all shops, cards and people shown are fictional.</p>
      </div>
    </footer>
  );
}
