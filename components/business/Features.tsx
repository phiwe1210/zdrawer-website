import SampleQr from "@/components/brand/SampleQr";
import styles from "./Features.module.css";

// /business section 2: what a merchant gets. Two wide tiles carry a small product view each;
// two narrow tiles stay text-only so the grid has rhythm instead of four identical boxes.
// Customer names are fictional.

const regulars = [
  { name: "Thandi M.", visits: 7, last: "Today" },
  { name: "Sipho K.", visits: 5, last: "Tue" },
  { name: "Lerato N.", visits: 3, last: "Last week" },
];

export default function Features() {
  return (
    <section className={styles.section} aria-labelledby="features-title">
      <div className="container">
        <header className={styles.head}>
          <p className={styles.kicker}>What you get</p>
          <h2 id="features-title" className={styles.title}>
            Everything a small shop needs to keep regulars <span>coming back.</span>
          </h2>
        </header>

        <div className={styles.grid}>
          <article className={`${styles.tile} ${styles.wide}`}>
            <Icon name="people" />
            <h3>Know your regulars</h3>
            <p>See who visits, how often and when they were last in. Only the details customers agree to share.</p>
            <div className={styles.table} aria-label="Example customer list">
              {regulars.map((r) => (
                <div key={r.name} className={styles.tr}>
                  <span className={styles.avatar} aria-hidden="true">
                    {r.name.charAt(0)}
                  </span>
                  <span className={styles.who}>{r.name}</span>
                  <span className={styles.meter} aria-label={`${r.visits} of 8 visits`}>
                    <span style={{ width: `${(r.visits / 8) * 100}%` }} />
                  </span>
                  <span className={styles.last}>{r.last}</span>
                </div>
              ))}
            </div>
          </article>

          <article className={styles.tile}>
            <Icon name="sliders" />
            <h3>Your programme, your rules</h3>
            <p>Name it, choose the reward and decide how many visits earn it. Change it whenever you like.</p>
            <ul className={styles.chips} aria-label="Example rewards">
              <li>
                Free coffee <span>8 visits</span>
              </li>
              <li>
                10% off <span>6 visits</span>
              </li>
              <li>
                Free haircut <span>10 visits</span>
              </li>
            </ul>
          </article>

          <article className={`${styles.tile} ${styles.dark}`}>
            <Icon name="phone" />
            <h3>Digital cards, no app</h3>
            <p>Customers join with their phone number and show a QR code when they pay. Nothing to download.</p>
            <div className={styles.qrCard}>
              <SampleQr className={styles.qr} />
              <span>Show this when you pay</span>
            </div>
          </article>

          <article className={`${styles.tile} ${styles.wide} ${styles.lilac}`}>
            <div className={styles.tileHead}>
              <Icon name="swap" />
              <span className="tag" style={{ background: "var(--zd-gold)", color: "var(--zd-ink)" }}>
                Future concept
              </span>
            </div>
            <h3>Partner swaps</h3>
            <p>
              Later, customers may be able to use rewards between participating local shops. It is not part of the
              first version.
            </p>
            <div className={styles.swap} aria-hidden="true">
              <span className={`${styles.mini} ${styles.miniPurple}`}>Village Greens</span>
              <span className={styles.swapChip}>
                <Icon name="swap" bare />
              </span>
              <span className={`${styles.mini} ${styles.miniPlum}`}>Sunrise Bakery</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

type IconName = "people" | "sliders" | "phone" | "swap";

function Icon({ name, bare = false }: { name: IconName; bare?: boolean }) {
  const paths: Record<IconName, React.ReactNode> = {
    people: (
      <>
        <circle cx="9" cy="8" r="3.2" />
        <path d="M3 19c.6-3.3 3-5 6-5s5.4 1.7 6 5" />
        <circle cx="17" cy="9" r="2.4" />
        <path d="M17.5 14c2 .3 3.2 1.8 3.5 4" />
      </>
    ),
    sliders: (
      <>
        <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
        <circle cx="15" cy="7" r="2" />
        <circle cx="9" cy="17" r="2" />
      </>
    ),
    phone: (
      <>
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
        <path d="M9.5 8h2v2h-2zM12.5 11h2v2h-2zM9.5 13h2M13 8h1.5" />
        <path d="M10.5 18.5h3" />
      </>
    ),
    swap: (
      <>
        <path d="M4 8h14M14 4l4 4-4 4" />
        <path d="M20 16H6M10 12l-4 4 4 4" />
      </>
    ),
  };
  const svg = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
  return bare ? svg : <span className={styles.icon}>{svg}</span>;
}
