import Image from "next/image";
import bannerLilac from "@/public/photos/people-banner-lilac.jpg";
import styles from "./ProfileSection.module.css";

// "/people" profile section (Phiwe, 30 Nov: "cool lets work on this page and change it to look more like
// this"), then (same day) "remove the text and have the profile take up more of the space". Built from Visuals/Design Sessions/2026-11-30 Profile Page/profile-showcase-blend.html: copy and an
// example profile card on the left, the woman-with-braids photo on the right. The card overlaps the photo
// on desktop and the reward tiles stack on a phone.
// Demo data only: Thandi M. and the masked number are fictional. "Cashback you can use from R5" from the
// mock-up was replaced, because the R5 minimum is an unconfirmed draft rule.

type Reward = { initial: string; shop: string; filled: number; title: string; text: string; ready?: boolean };

const REWARDS: Reward[] = [
  { initial: "K", shop: "Kasi Coffee", filled: 5, title: "5 of 6 visits", text: "One more until your free coffee." },
  { initial: "S", shop: "Sunrise Bakery", filled: 6, title: "Free loaf ready", text: "Use it on your next visit.", ready: true },
  { initial: "C", shop: "Corner Store", filled: 3, title: "R12.50 available", text: "Cashback you can use any time." },
];

export default function ProfileSection() {
  return (
    <section className={styles.section} aria-labelledby="profile-title">
      <div className={styles.photo}>
        <Image
          src={bannerLilac}
          alt="A smiling woman holding her phone with her Zdrawer stamps against her cheek"
          fill
          sizes="(max-width: 1100px) 100vw, 50vw"
        />
      </div>

      <div className={styles.inner}>
        {/* Visible eyebrow, headline and line removed (Phiwe, 30 Nov: "remove the text and have the profile
            take up more of the space"); a hidden heading keeps the page outline. */}
        <h2 id="profile-title" className="srOnly">
          Example Zdrawer profile
        </h2>

        <div className={styles.panel}>
          <div className={styles.head}>
            <span className={styles.avatar} aria-hidden="true">
              TM
            </span>
            <div className={styles.person}>
              <strong>Thandi M.</strong>
              <span>082 ••• 0123</span>
            </div>
            <div className={styles.saving}>
              <span>Saved at local shops</span>
              <strong>R26.50</strong>
            </div>
          </div>

          <div className={styles.rewardsHead}>
            <h3>Your rewards</h3>
            <span>Only you see them all</span>
          </div>

          <ul className={styles.grid}>
            {REWARDS.map((r) => (
              <li key={r.shop} className={`${styles.reward} ${r.ready ? styles.ready : ""}`}>
                <div className={styles.shop}>
                  <span className={styles.mark} aria-hidden="true">
                    {r.initial}
                  </span>
                  <strong>{r.shop}</strong>
                </div>
                <div className={styles.progress} role="img" aria-label={`${r.filled} of 6`}>
                  {Array.from({ length: 6 }, (_, i) => (
                    <span key={i} className={i < r.filled ? styles.on : ""} />
                  ))}
                </div>
                <p>
                  <strong>{r.title}</strong>
                  {r.text}
                </p>
              </li>
            ))}
          </ul>

          <p className={styles.note}>Example profile shown for demonstration.</p>
        </div>
      </div>
    </section>
  );
}
