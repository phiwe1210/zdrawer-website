"use client";

import { useState } from "react";
import styles from "./ProgrammePreview.module.css";

// Merchant setup preview (MVP brief §3 and screen 4): pick one of four programmes, set its numbers
// with steppers, read the customer terms, then try a typical R150 sale and watch the card change.
// Local state only: nothing is saved or sent. Shop and amounts are fictional.
// [TO CONFIRM] rounding and limits flagged in Design Sessions/2026-11-25 Web Slice 01 v01/NOTES.md.
// Polish pass (Phiwe, 30 Nov): no real brand names ("lets remove the names of the actual brands or
// company's in which we are basing the rewards options from"), icons and a filled selected state on the
// tiles, bigger steppers, a "what you'll give away" summary, and a live card that changes with the
// programme. Motion is CSS transitions only and switches off for prefers-reduced-motion.

type Id = "instant" | "cashback" | "later" | "stamps";

type Settings = {
  off: number; // rand off (instant, later)
  min: number; // spend needed for the rand off (instant, later)
  back: number; // rand back per R100 (cashback)
  pct: number; // % back (later)
  goal: number; // stamps for a free item (stamps)
};

const DEFAULTS: Settings = { off: 10, min: 100, back: 5, pct: 3, goal: 9 };
const SALE = 150; // typical sale size, set by the merchant in "Shop details"
const MAX_STAMPS = 12;

const PROGRAMMES: { id: Id; name: string; like: string; line: string }[] = [
  { id: "instant", name: "Instant savings", like: "Works like a supermarket savings card", line: "Rands off at the till" },
  { id: "cashback", name: "Cashback", like: "Works like a pharmacy cashback card", line: "Rands back to use any time" },
  { id: "later", name: "Save now and later", like: "Works like a points-plus-bonus card", line: "A % back plus a bigger-spend reward" },
  { id: "stamps", name: "Stamp card", like: "Works like a coffee-shop card", line: "Stamps towards a free item" },
];

// Fuller explanation of the selected programme (Phiwe, 30 Nov: "Yes, add them"). Research behind it:
// Concept and Research/Zdrawer Research/2026-11-30 R-002 The four reward programme types - notes for Zdrawer.md
const EXPLAIN: Record<Id, string> = {
  instant:
    "Your customers save straight away. When they spend over the amount you choose, the discount comes off at the till. It's simple to explain and easy to love. Best when you want members to feel the benefit on every visit.",
  cashback:
    "Every purchase adds rands to your customer's balance, which they spend next time they come in. It's the reward South Africans ask for most, and because it's spent on a later visit, it brings people back.",
  later:
    "A small % back on every purchase, plus a bigger reward when they spend more. It suits shops with bigger baskets that want to encourage people to add one more thing.",
  stamps:
    "One stamp per visit and a free item when the card is full. It's the simplest programme to run and the cheapest, because the reward is your own product. Tip: give one free stamp when people join, because customers who start with progress are more likely to finish.",
};

const rand = (n: number) => `R${n.toFixed(2)}`;

function terms(id: Id, s: Settings) {
  switch (id) {
    case "instant":
      return `Spend R${s.min} or more and get ${rand(s.off)} off, once a day.`;
    case "cashback":
      return `Get ${rand(s.back)} back for every R100 you spend. Use it any time from R5.`;
    case "later":
      return `Get ${s.pct}% back in rands on every purchase. Spend R${s.min} or more and get ${rand(s.off)} off.`;
    case "stamps":
      return `Get one stamp per visit, once a day. ${s.goal} stamps get you a free coffee.`;
  }
}

// What a customer gets on one sale of `sale` rands.
function onSale(id: Id, s: Settings, sale: number) {
  switch (id) {
    case "instant":
      return { off: sale >= s.min ? s.off : 0, saved: 0, stamp: 0 };
    case "cashback":
      return { off: 0, saved: Math.floor(sale / 100) * s.back, stamp: 0 }; // [TO CONFIRM] per full R100
    case "later":
      return { off: sale >= s.min ? s.off : 0, saved: Math.round(sale * s.pct) / 100, stamp: 0 };
    case "stamps":
      return { off: 0, saved: 0, stamp: 1 };
  }
}

// "What you'll give away", from the chosen programme and numbers.
function giveAway(id: Id, s: Settings) {
  if (id === "stamps") {
    return { big: `1 in ${s.goal}`, small: `coffees free, about ${Math.round(100 / s.goal)}% of stamp sales` };
  }
  const r = onSale(id, s, SALE);
  const total = r.off + r.saved;
  if (total === 0) return { big: "R0", small: `on a R${SALE} sale (it's under R${s.min})` };
  return { big: `About ${rand(total)}`, small: `per R${SALE} sale, ${((total / SALE) * 100).toFixed(1)}% of the bill` };
}

export default function ProgrammePreview() {
  const [id, setId] = useState<Id>("stamps");
  const [s, setS] = useState<Settings>(DEFAULTS);
  const [saved, setSaved] = useState(12.5);
  const [stamps, setStamps] = useState(5);
  const [result, setResult] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const away = giveAway(id, s);

  function choose(next: Id) {
    setId(next);
    setResult(null);
  }

  function step(key: keyof Settings, by: number, lo: number, hi: number) {
    setS((p) => ({ ...p, [key]: Math.min(hi, Math.max(lo, p[key] + by)) }));
    setResult(null);
    if (key === "goal") {
      const g = Math.min(hi, Math.max(lo, s.goal + by));
      setStamps((n) => Math.min(n, g - 1));
    }
  }

  function trySale() {
    const r = onSale(id, s, SALE);
    let msg: string;
    if (id === "stamps") {
      if (stamps + 1 >= s.goal) {
        setStamps(0);
        msg = "Card full: free coffee now";
      } else {
        setStamps(stamps + 1);
        msg = `+1 stamp · ${stamps + 1} of ${s.goal}`;
      }
    } else if (r.off && r.saved) {
      setSaved(saved + r.saved);
      msg = `${rand(r.off)} off and +${rand(r.saved)} saved`;
    } else if (r.off) {
      msg = `${rand(r.off)} off this sale`;
    } else if (r.saved) {
      setSaved(saved + r.saved);
      msg = `+${rand(r.saved)} saved`;
    } else {
      msg = "Not enough for a reward on this sale";
    }
    setResult(msg);
    setTick((t) => t + 1);
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.setup}>
        <fieldset className={styles.choices}>
          <legend className={styles.legend}>Choose a programme</legend>
          {PROGRAMMES.map((p) => (
            <label key={p.id} className={`${styles.choice} ${id === p.id ? styles.chosen : ""}`}>
              <input type="radio" name="programme" value={p.id} checked={id === p.id} onChange={() => choose(p.id)} />
              <span className={styles.choiceTop}>
                <ProgrammeIcon id={p.id} />
                <span className={styles.tick} aria-hidden="true">
                  <svg viewBox="0 0 16 16">
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                </span>
              </span>
              <span className={styles.choiceName}>{p.name}</span>
              <span className={styles.choiceLine}>{p.line}</span>
              <span className={styles.choiceLike}>{p.like}</span>
            </label>
          ))}
        </fieldset>

        <div className={styles.explain} aria-live="polite">
          <p className={styles.legend}>How {PROGRAMMES.find((p) => p.id === id)?.name} works</p>
          <p key={id} className={styles.explainText}>
            {EXPLAIN[id]}
          </p>
        </div>

        <div className={styles.numbers}>
          <p className={styles.legend}>Set the numbers</p>
          {(id === "instant" || id === "later") && (
            <>
              {id === "later" && <Stepper label="Back on every purchase" value={`${s.pct}%`} onDown={() => step("pct", -1, 1, 5)} onUp={() => step("pct", 1, 1, 5)} />}
              <Stepper label="Rands off" value={rand(s.off)} onDown={() => step("off", -5, 5, 30)} onUp={() => step("off", 5, 5, 30)} />
              <Stepper label="When they spend" value={`R${s.min}`} onDown={() => step("min", -50, 50, 300)} onUp={() => step("min", 50, 50, 300)} />
            </>
          )}
          {id === "cashback" && (
            <Stepper label="Back per R100 spent" value={rand(s.back)} onDown={() => step("back", -1, 2, 10)} onUp={() => step("back", 1, 2, 10)} />
          )}
          {id === "stamps" && (
            <Stepper label="Stamps for a free coffee" value={String(s.goal)} onDown={() => step("goal", -1, 6, MAX_STAMPS)} onUp={() => step("goal", 1, 6, MAX_STAMPS)} />
          )}

          <div className={styles.away} aria-live="polite">
            <span className={styles.awayLabel}>What you&rsquo;ll give away</span>
            <b>{away.big}</b>
            <span>{away.small}</span>
          </div>

          {/* "savings that expire" is an unconfirmed draft rule (How Points Work v0.1): flagged, not changed. */}
          <p className={styles.never}>
            Zdrawer never allows “only on Fridays”, small print, tiers, lucky draws or savings that expire.
          </p>
        </div>
      </div>

      <aside className={styles.preview} aria-label="Customer preview">
        <div className={styles.cardSlot}>
          <LiveCard id={id} s={s} saved={saved} stamps={stamps} />
          <p key={tick} className={`${styles.toast} ${result ? styles.toastOn : ""}`} role="status" aria-live="polite">
            {result ?? " "}
          </p>
        </div>

        <div className={styles.facts}>
          <p className={styles.terms}>
            <span>Customer terms</span>
            {terms(id, s)}
          </p>
          <button type="button" className={`btn btnPurple ${styles.try}`} onClick={trySale}>
            Try a R{SALE}.00 sale
          </button>
        </div>
      </aside>
    </div>
  );
}

// The customer's card. Its colour and main line follow the programme; stamp dots grow in and out.
function LiveCard({ id, s, saved, stamps }: { id: Id; s: Settings; saved: number; stamps: number }) {
  const bonus = Math.min(1, SALE / s.min);
  const label =
    id === "stamps"
      ? `Kasi Coffee card, ${stamps} of ${s.goal} stamps`
      : id === "instant"
        ? `Kasi Coffee card, ${rand(s.off)} off when you spend R${s.min}`
        : id === "cashback"
          ? `Kasi Coffee card, ${rand(saved)} saved`
          : `Kasi Coffee card, ${s.pct}% back and ${rand(saved)} saved`;

  return (
    <div className={`${styles.card} ${styles[`card_${id}`]}`} role="img" aria-label={label}>
      <span className={styles.cardFacet} aria-hidden="true" />
      <span className={styles.cardHead}>
        <span className={styles.cardBadge}>K</span>
        <span className={styles.cardShop}>Kasi Coffee</span>
      </span>

      <span key={id} className={styles.cardBody}>
        {id === "instant" && (
          <>
            <b className={styles.cardBig}>{rand(s.off)} off</b>
            <span className={styles.cardSmall}>when you spend R{s.min} or more</span>
          </>
        )}
        {id === "cashback" && (
          <>
            <b className={styles.cardBig}>{rand(saved)}</b>
            <span className={styles.cardSmall}>saved · {rand(s.back)} back per R100</span>
          </>
        )}
        {id === "later" && (
          <>
            <b className={styles.cardBig}>{s.pct}% back</b>
            <span className={styles.cardSmall}>{rand(saved)} saved</span>
            <span className={styles.bonus}>
              <span className={styles.bonusBar}>
                <i style={{ transform: `scaleX(${bonus})` }} />
              </span>
              <span className={styles.cardSmall}>
                {bonus >= 1 ? `${rand(s.off)} off unlocked` : `R${SALE} of R${s.min} for ${rand(s.off)} off`}
              </span>
            </span>
          </>
        )}
        {id === "stamps" && (
          <>
            <b className={styles.cardBig}>
              {stamps} of {s.goal}
            </b>
            <span className={styles.stampRow}>
              {Array.from({ length: MAX_STAMPS }, (_, i) => (
                <i key={i} className={`${i < s.goal ? styles.dotShown : ""} ${i < stamps ? styles.dotOn : ""}`} />
              ))}
            </span>
          </>
        )}
      </span>

      <span className={styles.cardFoot}>…123 · Zdrawer</span>
    </div>
  );
}

function ProgrammeIcon({ id }: { id: Id }) {
  const paths: Record<Id, React.ReactNode> = {
    instant: (
      <>
        <path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8.2 8.2a1.4 1.4 0 0 1 0 2l-7 7a1.4 1.4 0 0 1-2 0z" />
        <circle cx="8.5" cy="8.5" r="1.6" />
      </>
    ),
    cashback: (
      <>
        <ellipse cx="12" cy="6.5" rx="7" ry="3" />
        <path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
        <path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
      </>
    ),
    later: (
      <>
        <rect x="3.5" y="9" width="17" height="11.5" rx="1.5" />
        <path d="M2.5 9h19V6.5h-19zM12 6.5v14" />
        <path d="M12 6.5C10.5 3 6.5 3 7 5.2 7.4 6.6 12 6.5 12 6.5zM12 6.5c1.5-3.5 5.5-3.5 5-1.3-.4 1.4-5 1.3-5 1.3z" />
      </>
    ),
    stamps: (
      <>
        <path d="M9.5 3.5h5v5.5l2.5 3.5h-10l2.5-3.5z" />
        <rect x="4.5" y="12.5" width="15" height="4" rx="1" />
        <path d="M5 20h14" />
      </>
    ),
  };
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      {paths[id]}
    </svg>
  );
}

function Stepper({ label, value, onDown, onUp }: { label: string; value: string; onDown: () => void; onUp: () => void }) {
  return (
    <div className={styles.stepper}>
      <span className={styles.stepLabel}>{label}</span>
      <div className={styles.stepCtrl}>
        <button type="button" onClick={onDown} aria-label={`Less: ${label}`}>
          −
        </button>
        <output aria-live="polite">{value}</output>
        <button type="button" onClick={onUp} aria-label={`More: ${label}`}>
          +
        </button>
      </div>
    </div>
  );
}
