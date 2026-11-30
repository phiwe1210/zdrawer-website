import { MerchantForm, WaIcon } from "@/components/lead/LeadForms";
import { PHONE_DISPLAY, PHONE_TEL, WA_MERCHANT } from "@/lib/lead";
import styles from "./MerchantSignup.module.css";

// /business closing section: merchant interest sign-up (Phiwe, 30 Nov: "get merchants interested and sign up
// to be a part of it"). Leads go to the Google Sheet through /api/lead. The founding-shop offer is not
// decided, so nothing specific is promised here [TO CONFIRM with founder], and nothing says how many shops
// have joined. Replaces the footer's
// "Talk to us." row on this page.
// Merchant-first (Phiwe, 30 Nov: "I am going to go around to different merchants sending them the link,
// lets the call to action be merchant focussed first"): the same section closes Home too.
export default function MerchantSignup({
  eyebrow = "For shop owners",
  // No "first shops" wording (Phiwe, 30 Nov): "not to make it seem like we haven't gotten in touch with any shops".
  title = "Be part of the Zdrawer ecosystem.",
  lead = "Tell us about your business and we’ll get in touch.",
  tone = "lilac",
}: {
  tone?: "lilac" | "white";
  eyebrow?: string;
  title?: string;
  lead?: string;
}) {
  return (
    <section id="talk" className={`${styles.section} ${tone === "white" ? styles.white : ""}`} aria-labelledby="join-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 id="join-title" className={styles.title}>
            {title}
          </h2>
          <p className={styles.lead}>{lead}</p>

          <div className={styles.chat}>
            <span className={styles.chatLabel}>Rather chat?</span>
            <a href={WA_MERCHANT} className={`btn ${styles.waBtn}`} target="_blank" rel="noopener noreferrer">
              <WaIcon /> WhatsApp us
            </a>
            <span className={styles.number}>
              or call <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
            </span>
          </div>
        </div>

        <div className={styles.panel}>
          <MerchantForm />
        </div>
      </div>
    </section>
  );
}
