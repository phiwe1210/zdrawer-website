"use client";

import { useId, useState } from "react";
import styles from "./ProgrammePreview.module.css";

// The hero's live preview. A merchant names a programme, picks a reward and a card colour,
// then taps "Record a visit" and watches the customer's digital card fill up.
// Everything here is local state: nothing is saved or sent anywhere. All names are fictional.

type Tone = "purple" | "gold" | "white";
const REWARDS = ["Free coffee", "Free pastry", "10% off your next visit"] as const;
const GOALS = [6, 8, 10] as const;

export default function ProgrammePreview() {
  const id = useId();
  const [name, setName] = useState("The Corner Café");
  const [reward, setReward] = useState<(typeof REWARDS)[number]>(REWARDS[0]);
  const [goal, setGoal] = useState<(typeof GOALS)[number]>(8);
  const [tone, setTone] = useState<Tone>("purple");
  const [stamps, setStamps] = useState(5);
  const [lastAdded, setLastAdded] = useState<number | null>(null);

  const done = stamps >= goal;
  const shown = name.trim() || "Your business";

  function changeGoal(next: (typeof GOALS)[number]) {
    setGoal(next);
    setStamps((s) => Math.min(s, next));
    setLastAdded(null);
  }

  function recordVisit() {
    if (done) {
      setStamps(0); // reward given: the card starts again
      setLastAdded(null);
      return;
    }
    setLastAdded(stamps);
    setStamps(stamps + 1);
  }

  return (
    <div className={styles.wrap}>
      {/* The customer's card, as it would look on their phone */}
      <div className={styles.stage} aria-live="polite">
        <div className={`${styles.card} ${styles[tone]} ${done ? styles.ready : ""}`}>
          <span className={styles.sheen} aria-hidden="true" />
          <div className={styles.cardTop}>
            <span className={styles.label}>Rewards card</span>
            <span className={styles.mark} aria-hidden="true">
              {shown.charAt(0).toUpperCase()}
            </span>
          </div>
          <p className={styles.name}>{shown}</p>
          <p className={styles.reward}>
            {done ? (
              <strong>{reward} ready to claim</strong>
            ) : (
              <>
                {stamps} of {goal} visits · <span>{reward}</span>
              </>
            )}
          </p>
          <ol className={styles.stamps} aria-label={`${stamps} of ${goal} stamps collected`}>
            {Array.from({ length: goal }, (_, i) => (
              <li
                key={`${goal}-${i}`}
                className={`${styles.stamp} ${i < stamps ? styles.filled : ""} ${i === lastAdded ? styles.pop : ""}`}
              />
            ))}
          </ol>
          <span className={styles.brand}>Zdrawer</span>
        </div>

        <div className={`${styles.toast} ${done ? styles.toastOn : ""}`} role="status">
          <span className={styles.toastDot} aria-hidden="true" />
          {done ? `${reward} unlocked` : "Card on the customer's phone"}
        </div>
      </div>

      {/* The merchant's controls */}
      <form className={styles.panel} onSubmit={(e) => e.preventDefault()} aria-label="Programme setup preview">
        <div className={styles.panelHead}>
          <span className={styles.panelTitle}>Programme setup</span>
          <span className="tag" style={{ background: "var(--zd-lilac)", color: "var(--zd-ink)" }}>
            Try it
          </span>
        </div>

        <label className={styles.field} htmlFor={`${id}-name`}>
          <span>Business name</span>
          <input
            id={`${id}-name`}
            value={name}
            maxLength={22}
            onChange={(e) => setName(e.target.value)}
            autoComplete="off"
          />
        </label>

        <label className={styles.field} htmlFor={`${id}-reward`}>
          <span>Reward</span>
          <select id={`${id}-reward`} value={reward} onChange={(e) => setReward(e.target.value as typeof reward)}>
            {REWARDS.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </label>

        <div className={styles.row}>
          <fieldset className={styles.field}>
            <legend>Visits to earn it</legend>
            <div className={styles.segment}>
              {GOALS.map((g) => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={goal === g}
                  className={goal === g ? styles.on : ""}
                  onClick={() => changeGoal(g)}
                >
                  {g}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset className={styles.field}>
            <legend>Card colour</legend>
            <div className={styles.swatches}>
              {(["purple", "gold", "white"] as Tone[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-label={`${t} card`}
                  aria-pressed={tone === t}
                  className={`${styles.swatch} ${styles[`sw_${t}`]} ${tone === t ? styles.swOn : ""}`}
                  onClick={() => setTone(t)}
                />
              ))}
            </div>
          </fieldset>
        </div>

        <button type="button" className={`btn ${done ? "btnGold" : "btnPurple"} ${styles.visit}`} onClick={recordVisit}>
          {done ? "Give reward and start again" : "Record a visit"}
        </button>
      </form>
    </div>
  );
}
