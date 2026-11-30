import Image from "next/image";
import friends from "@/public/photos/people-friends-rewards.jpg";
import woman from "@/public/photos/people-woman-rewards.jpg";
import phoneEye from "@/public/photos/people-phone-eye.jpg";
import specials from "@/public/photos/value-specials.png";
import barista from "@/public/photos/value-barista-stamp.png";
import ValueCarousel, { type ValueTile } from "./ValueCarousel";
import { CustomerForm } from "@/components/lead/LeadForms";
import styles from "./Value.module.css";

// "/people" value tiles (Phiwe, 30 Nov: "remove the header text on this section, and just keep whats at the
// bottom. lets have the background images be layout like, and keep text at the bottom"): two full-bleed
// photo tiles, text laid over the bottom of each photo on a dark gradient. Headline and circle photos removed.
// Then (Phiwe, 30 Nov, "more like this"): edge to edge, each tile half the screen wide and near full height.
// Then (Phiwe, 30 Nov): four tiles in a slideshow with arrows (ValueCarousel).
// Photos are generated. Tiles 3 and 4 are Phiwe's barista and café photos (30 Nov). Amounts are fictional.
const TILES: ValueTile[] = [
  {
    photo: friends,
    alt: "Three friends laughing at a café while one shows his Zdrawer rewards on his phone",
    title: "Save every time you pay.",
    text: "Show your card or give your number at the till.",
    amount: "R10.00 off today",
  },
  {
    photo: woman,
    alt: "A smiling woman holding up her phone showing her Zdrawer rewards",
    title: "Earn cashback in rands.",
    // "usable from R5" and "It never expires" are unconfirmed draft rules: kept for now (Phiwe, 30 Nov), decision pending.
    text: "Real money back, usable from R5. It never expires.",
    amount: "+R5.00 cashback",
    textRight: true, // the phone is on the left of this photo
  },
  {
    // Real photo from Phiwe (30 Nov, "also for this use the image i am giving you"): ChatGPT image, 1448 x 1086.
    photo: barista,
    alt: "A smiling barista in a beanie and apron leaning on the counter of a café",
    title: "Your next one's on us.",
    text: "Collect a stamp every visit and get a free one when your card is full.",
    amount: "+1 stamp",
    focus: "88% 50%", // keeps his face (about 58-86% across) in the tile on desktop and phone
  },
  {
    // Refined photo from Phiwe (30 Nov, "please use the refined image"): ChatGPT image, 1448 x 1086.
    photo: specials,
    alt: "A woman laughing at a café counter",
    title: "Specials just for you.",
    text: "Member-only deals from the shops you visit most.",
    amount: "Members' special",
    focus: "35% 50%", // keeps her profile (about 40-59% across) in the tile on desktop and phone
  },
];

export default function Value() {
  return (
    <section id="value" className={styles.row} aria-label="What you get">
      <ValueCarousel tiles={TILES} />
    </section>
  );
}

// "/people" closing call to action: customer sign-up (Phiwe, 30 Nov: "lets have it just be interested in
// signing up, and also saving that information to a google sheet and have how we explained it to setup a
// profile and an account"). Saved to the Sheet tab "Customers" through /api/lead. The shop sign-up lives on
// Home and For businesses. The footer's "Talk to us." row stays hidden on this page.
export function CtaBand() {
  return (
    <section id="talk" className={styles.band} aria-labelledby="cta-title">
      <div className={styles.bandPhoto}>
        <Image src={phoneEye} alt="A young man holding his phone up over one eye, showing his Kasi Coffee card" fill sizes="(max-width: 900px) 100vw, 36vw" />
      </div>

      <div className={`container ${styles.bandInner}`}>
        <div className={`${styles.bandCopy} ${styles.ctaCopy}`}>
          <h2 id="cta-title" className={styles.bandTitle}>
            Get your Zdrawer.
          </h2>
          <p>Sign up now and we&rsquo;ll let you know when Zdrawer arrives at shops near you.</p>
          <div className={styles.signupForm}>
            <CustomerForm />
          </div>
        </div>
      </div>
    </section>
  );
}
