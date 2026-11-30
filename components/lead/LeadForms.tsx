"use client";

import { useId, useRef, useState } from "react";
import { CUSTOMER_NOTICE, INDUSTRIES, OTHER_INDUSTRY, PHONE_DISPLAY, WA_CUSTOMER, WA_MERCHANT, validateLead, type FieldErrors } from "@/lib/lead";
import styles from "./LeadForms.module.css";

// Merchant sign-up (Home, For businesses) and customer sign-up (For people), both posting to /api/lead.
// Checked in the browser first (same rules as the server), errors are announced and tied to their fields,
// the first wrong field gets focus, and a failed send keeps what was typed and offers WhatsApp instead.

type State = "idle" | "sending" | "done" | "doneUnstored" | "failed";

function useLead(type: "merchant" | "customer") {
  const [state, setState] = useState<State>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [message, setMessage] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, unknown>;
    const payload = { ...data, type, consent: data.consent === "on", page: location.pathname };

    const check = validateLead(payload);
    if (check.errors) {
      setErrors(check.errors);
      setState("idle");
      // Focus the first wrong field in the order it appears on the page.
      const wrong = check.errors;
      const first = Array.from(form.elements).find((el) => {
        const name = (el as HTMLInputElement).name;
        return Boolean(name && wrong[name]);
      }) as HTMLElement | undefined;
      first?.focus();
      return;
    }

    setErrors({});
    setState("sending");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const out = (await res.json().catch(() => ({}))) as { ok?: boolean; stored?: boolean; errors?: FieldErrors; error?: string };
      if (res.ok && out.ok) {
        setState(out.stored ? "done" : "doneUnstored");
        form.reset();
      } else if (out.errors) {
        setErrors(out.errors);
        setState("idle");
      } else {
        setMessage(out.error ?? "We couldn't send that just now.");
        setState("failed");
      }
    } catch {
      setMessage("We couldn't send that just now.");
      setState("failed");
    }
  }

  return { state, setState, errors, message, formRef, onSubmit };
}

function Field({
  name,
  label,
  error,
  hint,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  hint?: string;
  children: (props: { id: string; "aria-invalid"?: true; "aria-describedby"?: string }) => React.ReactNode;
}) {
  const id = `${useId()}-${name}`;
  const describedBy = [hint ? `${id}-hint` : "", error ? `${id}-err` : ""].filter(Boolean).join(" ") || undefined;
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {hint && (
        <span id={`${id}-hint`} className={styles.hint}>
          {hint}
        </span>
      )}
      {children({ id, "aria-invalid": error ? true : undefined, "aria-describedby": describedBy })}
      {error && (
        <span id={`${id}-err`} className={styles.error}>
          {error}
        </span>
      )}
    </div>
  );
}

// Hidden from people; bots that fill every field get dropped by the server.
function Honeypot() {
  return (
    <div className={styles.honey} aria-hidden="true">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

function Consent({ error, text }: { error?: string; text: string }) {
  const id = useId();
  return (
    <div className={styles.consent}>
      <input
        type="checkbox"
        id={id}
        name="consent"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
      />
      <label htmlFor={id}>{text}</label>
      {error && (
        <span id={`${id}-err`} className={styles.error}>
          {error}
        </span>
      )}
    </div>
  );
}

function Status({ state, message, whatsapp, again, thanks }: { state: State; message: string; whatsapp: string; again: () => void; thanks: string }) {
  return (
    <div className={styles.status} role="status" aria-live="polite">
      {state === "done" && (
        <div className={styles.ok}>
          <b>{thanks}</b>
          <span>We&rsquo;ll be in touch soon.</span>
          <button type="button" className={styles.linkBtn} onClick={again}>
            Send another
          </button>
        </div>
      )}
      {state === "doneUnstored" && (
        <div className={styles.ok}>
          <b>{thanks}</b>
          <span>
            We&rsquo;ll be in touch. Or WhatsApp us on <a href={whatsapp}>{PHONE_DISPLAY}</a>.
          </span>
          <button type="button" className={styles.linkBtn} onClick={again}>
            Send another
          </button>
        </div>
      )}
      {state === "failed" && (
        <div className={styles.fail} role="alert">
          <b>{message}</b>
          <span>
            Your details are still in the form. Try again, or WhatsApp us on <a href={whatsapp}>{PHONE_DISPLAY}</a>.
          </span>
        </div>
      )}
    </div>
  );
}

function ErrorSummary({ errors }: { errors: FieldErrors }) {
  const n = Object.keys(errors).length;
  if (!n) return null;
  return (
    <p className={styles.summary} role="alert">
      {n === 1 ? "One thing needs fixing" : `${n} things need fixing`} before we can send this.
    </p>
  );
}

/* ---------------- For businesses: merchant sign-up ---------------- */

export function MerchantForm() {
  const { state, setState, errors, message, formRef, onSubmit } = useLead("merchant");
  const [other, setOther] = useState(false);
  const sent = state === "done" || state === "doneUnstored";

  return (
    <div className={`${styles.wrap} ${styles.light}`}>
      {!sent && (
        <form ref={formRef} className={styles.form} onSubmit={onSubmit} onReset={() => setOther(false)} noValidate aria-label="Join the Zdrawer ecosystem">
          <ErrorSummary errors={errors} />
          <div className={styles.row}>
            <Field name="shopName" label="Shop name" error={errors.shopName}>
              {(p) => <input {...p} name="shopName" autoComplete="organization" maxLength={120} />}
            </Field>
            <Field name="ownerName" label="Your name" error={errors.ownerName}>
              {(p) => <input {...p} name="ownerName" autoComplete="name" maxLength={120} />}
            </Field>
          </div>
          <div className={styles.row}>
            <Field name="industry" label="Industry" error={errors.industry}>
              {(p) => (
                <select {...p} name="industry" defaultValue="" onChange={(e) => setOther(e.currentTarget.value === OTHER_INDUSTRY)}>
                  <option value="" disabled>
                    Choose one
                  </option>
                  {INDUSTRIES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <Field name="area" label="Area or suburb" error={errors.area}>
              {(p) => <input {...p} name="area" autoComplete="address-level2" maxLength={120} />}
            </Field>
          </div>
          {other && (
            <Field name="industryOther" label="Your industry" error={errors.industryOther}>
              {(p) => <input {...p} name="industryOther" maxLength={80} />}
            </Field>
          )}
          <div className={styles.row}>
            <Field name="phone" label="Phone number" hint="We'll call or WhatsApp you on this number." error={errors.phone}>
              {(p) => <input {...p} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="082 123 4567" maxLength={20} />}
            </Field>
            <Field name="email" label="Email (optional)" hint="If you'd also like updates by email." error={errors.email}>
              {(p) => <input {...p} name="email" type="email" inputMode="email" autoComplete="email" placeholder="name@example.co.za" maxLength={160} />}
            </Field>
          </div>
          <Consent error={errors.consent} text="Zdrawer may contact me about joining. My details won't be shared or sold." />
          <Honeypot />
          <button type="submit" className={`btn btnPurple ${styles.submit}`} disabled={state === "sending"}>
            {state === "sending" ? "Sending…" : "Count me in"}
          </button>
        </form>
      )}
      <Status state={state} message={message} whatsapp={WA_MERCHANT} again={() => setState("idle")} thanks="Thank you, we've got your shop's details." />
    </div>
  );
}

/* ---------------- For people: customer sign-up (register interest) ---------------- */

export function CustomerForm() {
  const { state, setState, errors, message, formRef, onSubmit } = useLead("customer");
  const sent = state === "done" || state === "doneUnstored";

  return (
    <div className={`${styles.wrap} ${styles.dark}`}>
      {!sent && (
        <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate aria-label="Sign up for Zdrawer">
          <ErrorSummary errors={errors} />
          <div className={styles.row}>
            <Field name="firstName" label="First name" error={errors.firstName}>
              {(p) => <input {...p} name="firstName" autoComplete="given-name" maxLength={60} />}
            </Field>
            <Field name="surname" label="Surname" error={errors.surname}>
              {(p) => <input {...p} name="surname" autoComplete="family-name" maxLength={60} />}
            </Field>
          </div>
          <div className={styles.row}>
            <Field name="phone" label="Phone number" hint="This will be your Zdrawer number." error={errors.phone}>
              {(p) => <input {...p} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="082 123 4567" maxLength={20} />}
            </Field>
            <Field name="email" label="Email (optional)" error={errors.email}>
              {(p) => <input {...p} name="email" type="email" inputMode="email" autoComplete="email" placeholder="name@example.co.za" maxLength={160} />}
            </Field>
          </div>
          <Honeypot />
          <div className={styles.actions}>
            <button type="submit" className={`btn btnGold ${styles.submit}`} disabled={state === "sending"}>
              {state === "sending" ? "Sending…" : "Sign me up"}
            </button>
            <a href={WA_CUSTOMER} className={styles.wa} target="_blank" rel="noopener noreferrer">
              <WaIcon /> Or WhatsApp us
            </a>
          </div>
          {/* Consent notice replaces the tick box (Phiwe, 30 Nov); recorded as "notice shown". */}
          <p className={styles.notice}>{CUSTOMER_NOTICE}</p>
        </form>
      )}
      <Status
        state={state}
        message={message}
        whatsapp={WA_CUSTOMER}
        again={() => setState("idle")}
        thanks="Thank you, you're on the list."
      />
    </div>
  );
}

export function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={styles.waIcon}>
      <path d="M4.5 19.5 5.6 16A8 8 0 1 1 8.4 18.6z" />
      <path d="M9.3 8.6c.2-.4.6-.4.8 0l.6 1.3c.1.3 0 .5-.2.7l-.4.4c.5 1.1 1.4 2 2.5 2.5l.4-.4c.2-.2.5-.3.7-.2l1.3.6c.4.2.4.6 0 .8-1.6 1-5-1.4-5.9-3.9-.2-.7-.1-1.3.2-1.8z" />
    </svg>
  );
}
