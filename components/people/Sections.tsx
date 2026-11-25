import Image from "next/image";
import SampleQr from "@/components/brand/SampleQr";
import cafeWide from "@/public/photos/people-cafe-wide.jpg";
import bannerPlum from "@/public/photos/people-banner-plum.jpg";
import bannerLilac from "@/public/photos/people-banner-lilac.jpg";
import styles from "./Sections.module.css";

// For people sections added 25 Nov (Phiwe replaced "Your number" and "Made for the shops on your street"):
// 1. CafeBand: full-bleed photo from Phiwe's mock-up (reference 18, regenerated without baked-in text).
// 2. NumberPromise: "Your number. Nothing else." on Phiwe's plum banner photo (reference 22): checklist + join QR.
// 3. JoinBanner: closing invitation on Phiwe's lilac banner photo (reference 23).
// People are generated placeholders; shops are fictional; the QR is a labelled demo.

export function CafeBand() {
  return (
    <section className={styles.cafe} aria-labelledby="cafe-title">
      <Image src={cafeWide} alt="Three friends laughing at an outdoor café while one shows his rewards on his phone" fill sizes="100vw" />
      <div className={`container ${styles.cafeInner}`}>
        <h2 id="cafe-title" className={styles.cafeTitle}>
          <span className={styles.lightW}>Your local,</span> <span className={styles.underline}>rewarded.</span>
        </h2>
        <p className={styles.cafeLead}>
          Coffee with friends, bread on the way home, airtime at the spaza. Every visit adds up.
        </p>
        <a href="#talk" className="btn btnGold">
          Ask your shop about Zdrawer
        </a>
      </div>
    </section>
  );
}

export function NumberPromise() {
  const checks = [
    { k: "You give", v: "your phone number" },
    { k: "You get", v: "rands off at the till" },
    { k: "We never", v: "sell your details, track what you buy or ask for ID" },
  ];
  return (
    <section id="deal" className={styles.promise} aria-labelledby="deal-title">
      <div className={styles.bannerArt}>
        <Image src={bannerPlum} alt="A woman blowing a kiss while holding up her phone showing her Zdrawer stamps" fill sizes="100vw" />
      </div>

      <div className={`container ${styles.promiseInner}`}>
        <div className={styles.promiseCopy}>
          <h2 id="deal-title" className={styles.promiseTitle}>
            <span className={styles.lightW}>Your number.</span> Nothing else.
          </h2>
          <ul className={styles.checks}>
            {checks.map((c) => (
              <li key={c.k}>
                <Check />
                <span>
                  <b>{c.k}</b> {c.v}
                </span>
              </li>
            ))}
          </ul>
          <div className={styles.join}>
            <SampleQr className={styles.joinQr} />
            <p>
              <b>Scan at the counter to join</b>
              No app, no card, no PIN, no ID number. Demo QR.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function JoinBanner() {
  return (
    <section className={styles.joinBanner} aria-labelledby="join-title">
      <div className={styles.bannerArt}>
        <Image src={bannerLilac} alt="A smiling woman holding her phone with her Zdrawer stamps against her cheek" fill sizes="100vw" />
      </div>
      <div className={`container ${styles.joinInner}`}>
        <div className={styles.joinCopy}>
          <h2 id="join-title" className={styles.joinTitle}>
            <span className={styles.lightW}>Your next visit</span> <span className={styles.underline}>counts.</span>
          </h2>
          <p>Join at the counter with your phone number and start saving today.</p>
          <a href="#talk" className="btn btnPurple">
            Ask your shop about Zdrawer
          </a>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg className={styles.check} viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="9" />
      <path d="M6 10.5l2.6 2.5L14 7.5" />
    </svg>
  );
}
