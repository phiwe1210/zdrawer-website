"use client";

import { useState } from "react";
import ZdCard from "@/components/brand/ZdCard";
import styles from "./ProgrammePreview.module.css";

// Merchant setup preview (MVP brief §3 and screen 4): pick one of four programmes, set its numbers
// with steppers, read the customer terms, then try a typical R150 sale and watch the card change.
// Local state only: nothing is saved or sent. Shop and amounts are fictional.
// [TO CONFIRM] rounding and limits flagged in Design Sessions/2026-11-25 Web Slice 01 v01/NOTES.md.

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

const PROGRAMMES: { id: Id; name: string; like: string; line: string }[] = [
  { id: "instant", name: "Instant savings", like: "Works like Checkers Xtra Savings, Spar", line: "Rands off at the till" },
  { id: "cashback", name: "Cashback", like: "Works like Clicks, Dis-Chem", line: "Rands back to use any time" },
  { id: "later", name: "Save now and later", like: "Works like Pick n Pay Smart Shopper", line: "A % back plus a bigger-spend reward" },
  { id: "stamps", name: "Stamp card", like: "Works like a coffee-shop card", line: "Stamps towards a free item" },
];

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

export default function ProgrammePreview() {
  const [id, setId] = useState<Id>("stamps");
  const [s, setS] = useState<Settings>(DEFAULTS);
  const [saved, setSaved] = useState(12.5);
  const [stamps, setStamps] = useState(5);
  const [result, setResult] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  const typical = onSale(id, s, SALE);
  const givenBack = typical.off + typical.saved;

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
              <span className={styles.choiceName}>
                {p.name}
                {p.id === "stamps" && <span className={styles.suggested}>Suggested</span>}
              </span>
              <span className={styles.choiceLine}>{p.line}</span>
              <span className={styles.choiceLike}>{p.like}</span>
            </label>
          ))}
        </fieldset>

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
            <Stepper label="Stamps for a free coffee" value={String(s.goal)} onDown={() => step("goal", -1, 6, 12)} onUp={() => step("goal", 1, 6, 12)} />
          )}
          <p className={styles.never}>
            Zdrawer never allows “only on Fridays”, small print, tiers, lucky draws or savings that expire.
          </p>
        </div>
      </div>

      <aside className={styles.preview} aria-label="Customer preview">
        <div className={styles.cardSlot}>
          <ZdCard
            shop="Kasi Coffee (test)"
            saved={id === "stamps" ? undefined : rand(saved)}
            stamps={id === "stamps" ? { have: stamps, of: s.goal } : undefined}
          />
          <p key={tick} className={`${styles.toast} ${result ? styles.toastOn : ""}`} role="status" aria-live="polite">
            {result ?? " "}
          </p>
        </div>

        <div className={styles.facts}>
          <p className={styles.terms}>
            <span>Customer terms</span>
            {terms(id, s)}
          </p>
          <p className={styles.back}>
            Given back on a typical R{SALE} sale
            <b>{id === "stamps" ? "1 stamp" : rand(givenBack)}</b>
          </p>
          <button type="button" className={`btn btnPurple ${styles.try}`} onClick={trySale}>
            Try a R{SALE}.00 sale
          </button>
        </div>
      </aside>
    </div>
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
