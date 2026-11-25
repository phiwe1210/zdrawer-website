import Image from "next/image";
import ZdCard from "@/components/brand/ZdCard";
import PhoneCard from "./PhoneCard";
import cafe from "@/public/photos/cafe-counter-wide.jpg";
import styles from "./Sections.module.css";

// The rest of the "/" page (For people reference), rewritten for digital cards:
// the earlier "Scan. Recognise. Save." flow scanned existing cards, which is out of scope.
// All shops, people and amounts are fictional.

export function JoinShowSave() {
  return (
    <section className={styles.light} aria-labelledby="jss-title">
      <div className={`container ${styles.split}`}>
        <div className={styles.copy}>
          <h2 id="jss-title" className={styles.h2}>
            Join. Show. <span>Save.</span>
          </h2>
          <p className={styles.p}>
            Scan the QR at the counter, give your phone number and your card opens in your phone&rsquo;s browser.
            Show it when you pay, or just say your number.
          </p>
          <a href="#deal" className={`btn ${styles.outline}`}>
            What we keep
          </a>
        </div>
        <div className={styles.visual}>
          <PhoneCard />
        </div>
      </div>
    </section>
  );
}

export function Steps() {
  const steps = [
    { icon: "join", title: "Join with your number", text: "At the counter, in under a minute. No app, no card, no PIN, no ID number." },
    { icon: "show", title: "Show your card", text: "Your card has a QR code. Or give your number at the till." },
    { icon: "save", title: "Spend your savings", text: "Savings show in rands, usable from R5. They never expire." },
  ] as const;
  return (
    <section id="how-it-works" className={styles.band} aria-label="How it works">
      <ul className={`container ${styles.steps}`}>
        {steps.map((s) => (
          <li key={s.title}>
            <StepIcon name={s.icon} />
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function PhotoBand() {
  return (
    <section className={styles.photoBand} aria-label="Your neighbourhood shops">
      <Image src={cafe} alt="A customer and a café owner laughing across the counter" sizes="100vw" />
      <p className={styles.photoToast} aria-hidden="true">
        +R6.00 saved · Kasi Coffee (test)
      </p>
    </section>
  );
}

export function Shops() {
  return (
    <section className={styles.white} aria-labelledby="shops-title">
      <div className={`container ${styles.split}`}>
        <div className={styles.copy}>
          <h2 id="shops-title" className={styles.h2}>
            Every local shop, <span>one drawer.</span>
          </h2>
          <p className={styles.p}>
            Each shop you join adds its card to your drawer. Only you can see them all; a shop only sees its own
            card.
          </p>
        </div>
        <div className={styles.float} aria-label="Three example shop cards">
          <ZdCard shop="Sunrise Bakery (test)" saved="R8.00" tone="gold" className={`${styles.fc} ${styles.f1}`} />
          <ZdCard shop="Corner Store (test)" saved="R12.50" tone="white" className={`${styles.fc} ${styles.f2}`} />
          <ZdCard shop="Kasi Coffee (test)" stamps={{ have: 5, of: 9 }} className={`${styles.fc} ${styles.f3}`} />
        </div>
      </div>
    </section>
  );
}

export function Deal() {
  const never = [
    "Sell your details",
    "Keep what you bought",
    "Price you differently",
    "Send other companies' offers",
    "Ask for your ID number",
    "Show another shop anything",
  ];
  return (
    <section id="deal" className={styles.light} aria-labelledby="deal-title">
      <div className={`container ${styles.deal}`}>
        <div className={styles.dealHead}>
          <PromiseBadge />
          <h2 id="deal-title" className={styles.h2}>
            Your number. Your savings. <span>Nothing else.</span>
          </h2>
        </div>

        <div className={styles.dealBox}>
          <p className={styles.dealRow}>
            <span>You give</span>
            <b>Your phone number</b>
          </p>
          <p className={styles.dealRow}>
            <span>You get</span>
            <b>Rands off at the till</b>
          </p>
          <p className={styles.dealNote}>Never sold · never priced differently · never flooded with messages</p>
        </div>

        <div className={styles.never}>
          <h3>What we never do</h3>
          <ul>
            {never.map((n) => (
              <li key={n}>
                <Check />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function FutureSwap() {
  return (
    <section className={styles.lilac} aria-labelledby="swap-title">
      <div className={`container ${styles.split}`}>
        <div className={styles.copy}>
          <span className="tag" style={{ background: "var(--zd-gold)", color: "#121214", justifySelf: "start" }}>
            Future concept
          </span>
          <h2 id="swap-title" className={styles.h2}>
            Swap eligible rewards <span>between shops.</span>
          </h2>
          <p className={styles.p}>
            We&rsquo;re exploring a way to use rewards across participating local shops. It isn&rsquo;t part of
            the first version.
          </p>
          <a href="#talk" className={`btn ${styles.outline}`}>
            Tell us what you think
          </a>
        </div>
        <div className={styles.swap} aria-hidden="true">
          <ZdCard shop="Village Greens (test)" saved="R10.00" className={styles.s1} />
          <span className={styles.swapChip}>
            <svg viewBox="0 0 24 24">
              <path d="M4 8h14M14 4l4 4-4 4" />
              <path d="M20 16H6M10 12l-4 4 4 4" />
            </svg>
          </span>
          <ZdCard shop="Sunrise Bakery (test)" saved="R8.00" tone="plum" className={styles.s2} />
        </div>
      </div>
    </section>
  );
}

/* ---------- small drawn pieces ---------- */

function StepIcon({ name }: { name: "join" | "show" | "save" }) {
  const p = {
    join: (
      <>
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
        <path d="M12 8.5v6M9 11.5h6" />
      </>
    ),
    show: (
      <>
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
        <path d="M9 9h2v2H9zM13 13h2v2h-2zM13 9h2M9 15h2" />
      </>
    ),
    save: (
      <>
        <rect x="3" y="4" width="18" height="6" rx="2" />
        <rect x="3" y="11" width="18" height="9" rx="2.5" />
        <path d="M10 15.5h4" />
      </>
    ),
  }[name];
  return (
    <svg className={styles.stepIcon} viewBox="0 0 24 24" aria-hidden="true">
      {p}
    </svg>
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

// The round promise badge (brief §6): amber ring with text running round it, dark centre.
function PromiseBadge() {
  return (
    <svg className={styles.badge} viewBox="0 0 160 160" role="img" aria-label="No app, no card, no PIN, no ID number">
      <defs>
        <path id="ring" d="M80 80m-58 0a58 58 0 1 1 116 0a58 58 0 1 1-116 0" />
      </defs>
      <circle cx="80" cy="80" r="78" fill="var(--zd-gold)" />
      <circle cx="80" cy="80" r="44" fill="#121214" />
      <text fontSize="11.5" fontWeight="800" letterSpacing="1.1" fill="#121214">
        <textPath href="#ring">NO APP · NO CARD · NO PIN · NO ID NUMBER ·</textPath>
      </text>
      <g transform="translate(64 66)" aria-hidden="true">
        <rect x="0" y="0" width="32" height="9" rx="3.5" fill="var(--zd-purple)" opacity="0.6" />
        <rect x="0" y="11" width="32" height="16" rx="4.5" fill="var(--zd-purple)" />
        <rect x="10" y="17" width="12" height="3.5" rx="1.75" fill="var(--zd-gold)" />
      </g>
    </svg>
  );
}
