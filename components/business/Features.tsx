import SampleQr from "@/components/brand/SampleQr";
import styles from "./Features.module.css";

// /business section 3: what running Zdrawer looks like day to day. Customer names are fictional.

const regulars = [
  { name: "Thandi M.", visits: 7, last: "Today" },
  { name: "Sipho K.", visits: 5, last: "Tue" },
  { name: "Lerato N.", visits: 3, last: "Last week" },
];

export default function Features() {
  return (
    <section className={styles.section} aria-labelledby="features-title">
      <div className="container">
        <h2 id="features-title" className={styles.title}>
          Built for a busy counter, <span>not a head office.</span>
        </h2>

        <div className={styles.grid}>
          <article className={`${styles.tile} ${styles.wide}`}>
            <Icon name="people" />
            <h3>Your customers are yours</h3>
            <p>
              See who came back and when. You keep only a phone number and visits, with the customer&rsquo;s
              agreement, and you can download your list any time.
            </p>
            <div className={styles.table} aria-label="Example customer list">
              {regulars.map((r) => (
                <div key={r.name} className={styles.tr}>
                  <span className={styles.avatar} aria-hidden="true">
                    {r.name.charAt(0)}
                  </span>
                  <span className={styles.who}>{r.name}</span>
                  <span className={styles.meter} aria-label={`${r.visits} visits this month`}>
                    <span style={{ width: `${(r.visits / 8) * 100}%` }} />
                  </span>
                  <span className={styles.last}>{r.last}</span>
                </div>
              ))}
            </div>
          </article>

          <article className={styles.tile}>
            <Icon name="serve" />
            <h3>Serve a customer in seconds</h3>
            <p>Scan their card or type their number. We read it back so the right person gets the reward.</p>
            <div className={styles.readback} aria-label="Example: number read back">
              <span>082 555 0123, correct?</span>
              <span className={styles.yes}>Yes</span>
            </div>
          </article>

          <article className={`${styles.tile} ${styles.dark}`}>
            <Icon name="phone" />
            <h3>Digital cards, no app</h3>
            <p>Customers scan the QR on your counter and join with their number. Their card lives in their phone&rsquo;s browser.</p>
            <div className={styles.qrCard}>
              <SampleQr className={styles.qr} />
              <span>Demo QR · Scan to join</span>
            </div>
          </article>

          <article className={`${styles.tile} ${styles.wide} ${styles.lilac}`}>
            <div className={styles.tileHead}>
              <Icon name="later" />
              <span className="tag" style={{ background: "var(--zd-gold)", color: "#121214" }}>
                Later phase
              </span>
            </div>
            <h3>Coming after the first version</h3>
            <p>We&rsquo;re building the essentials first. These are planned, not promised for launch.</p>
            <ul className={styles.later}>
              <li>
                <b>Reports</b>
                <span>Who came back, savings used, what the shop owes</span>
              </li>
              <li>
                <b>Messages</b>
                <span>Up to two offers a month through your WhatsApp</span>
              </li>
              <li>
                <b>Partner swaps</b>
                <span>Using rewards between local shops</span>
              </li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

type IconName = "people" | "serve" | "phone" | "later";

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    people: (
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 19c.6-3.3 3-5 6-5s5.4 1.7 6 5" />
        <circle cx="17" cy="9" r="2.4" />
        <path d="M17.5 14c2 .3 3.2 1.8 3.5 4" />
      </>
    ),
    serve: (
      <>
        <path d="M4 7V5a1 1 0 0 1 1-1h2M17 4h2a1 1 0 0 1 1 1v2M20 17v2a1 1 0 0 1-1 1h-2M7 20H5a1 1 0 0 1-1-1v-2" />
        <path d="M8 12h8" />
      </>
    ),
    phone: (
      <>
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
        <path d="M9.5 8h2v2h-2zM12.5 11h2v2h-2zM9.5 13h2M13 8h1.5" />
        <path d="M10.5 18.5h3" />
      </>
    ),
    later: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
  };
  return (
    <span className={styles.icon}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {paths[name]}
      </svg>
    </span>
  );
}
