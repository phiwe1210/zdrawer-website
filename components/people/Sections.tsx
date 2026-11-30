import Image from "next/image";
import cafeWide from "@/public/photos/people-cafe-wide.jpg";
import bannerPlum from "@/public/photos/people-banner-plum.jpg";
import ZdCard from "@/components/brand/ZdCard";
import styles from "./Sections.module.css";

// For people sections added 25 Nov (Phiwe replaced "Your number" and "Made for the shops on your street"):
// 1. CafeBand: full-bleed photo from Phiwe's mock-up (reference 18, regenerated without baked-in text).
// 2. NumberPromise: "From number to saving." on Phiwe's plum banner photo (reference 22): four join steps
//    and the digital card with its QR code.
// (The lilac photo section is now the profile section, in ProfileSection.tsx.)
// People are generated placeholders; shops are fictional.

export function CafeBand() {
  return (
    <section className={styles.cafe} aria-labelledby="cafe-title">
      <Image src={cafeWide} alt="Three friends laughing at an outdoor café while one shows his rewards on his phone" fill sizes="100vw" />
      <div className={`container ${styles.cafeInner}`}>
        <h2 id="cafe-title" className={styles.cafeTitle}>
          Made for the shops you love.
        </h2>
        <p className={styles.cafeLead}>
          Coffee with friends, bread on the way home, airtime at the spaza. Every visit adds up.
        </p>
        {/* "Ask your shop about Zdrawer" button removed (Phiwe, 30 Nov). */}
      </div>
    </section>
  );
}

// Join section rewrite (Phiwe, 30 Nov): "From number to saving." with four numbered steps; QR box and
// "We never … ask for ID" removed ("lets not mention qr codes as of yet"; sign-up will use a one-time code).
const JOIN_STEPS = [
  "Give your phone number at the counter of any shop that uses Zdrawer.",
  "Confirm it's you with the code we send to your phone.",
  "Your card appears in your drawer, with a welcome reward if the shop offers one.",
  "Joining another shop? Give the same number, and the card goes into the same drawer.",
];

// The part up to and including the first full stop or question mark is bold.
function splitLead(text: string) {
  const m = text.match(/^[^.?]*[.?]/);
  const lead = m ? m[0] : text;
  return { lead, rest: text.slice(lead.length).trim() };
}

export function NumberPromise() {
  return (
    <section id="deal" className={styles.promise} aria-labelledby="deal-title">
      <div className={styles.bannerArt}>
        <Image src={bannerPlum} alt="A woman blowing a kiss while holding up her phone showing her Zdrawer stamps" fill sizes="100vw" />
      </div>

      <div className={`container ${styles.promiseInner}`}>
        <div className={styles.promiseCopy}>
          <h2 id="deal-title" className={styles.promiseTitle}>
            From number to saving.
          </h2>
          <div className={styles.stepsRow}>
          <ol className={styles.checks}>
            {JOIN_STEPS.map((step, i) => {
              const { lead, rest } = splitLead(step);
              return (
                <li key={step}>
                  <span className={styles.stepNum} aria-hidden="true">
                    {i + 1}
                  </span>
                  <span>
                    <b>{lead}</b>
                    {rest && ` ${rest}`}
                  </span>
                </li>
              );
            })}
          </ol>
          {/* The actual digital card (Phiwe, 30 Nov: "lets have the actual digital card perhaps with a QR code
              much like on the other page"): the card face, with its QR back in front, as in How it works. */}
          <div className={styles.cardPair} aria-label="Example Zdrawer digital card for Kasi Coffee, with its QR code" role="img">
            <ZdCard shop="Kasi Coffee" saved="R12.50" stamps={{ have: 5, of: 9 }} className={styles.cardFront} />
            <ZdCard shop="Kasi Coffee" side="back" className={styles.cardBack} />
          </div>
          </div>
          {/* Small print ("No smartphone?…", "New phone?…") removed (Phiwe, 30 Nov). */}
        </div>

      </div>
    </section>
  );
}
