import Link from "next/link";
import Drawer from "@/components/brand/Drawer";
import ZdCard from "@/components/brand/ZdCard";
import Drawer3D from "@/components/people/Drawer3D";
import { Arrow } from "@/components/people/Hero";
import heroStyles from "@/components/people/Hero.module.css";
import styles from "./HomeHero.module.css";

// "/" section 1: the approved 3D drawer (Phiwe, 25 Nov: "this drawer with the cards to be the home page"),
// with what Zdrawer is and a door for each side. Fictional shops.
export default function HomeHero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy} data-enter>
          <h1 className={styles.title}>
            <span className={styles.light}>Rewards for the shops</span> <span className={styles.accent}>on your street.</span>
          </h1>
          <p className={styles.lead}>
            Small shops reward the customers who keep coming back. Customers keep every shop&rsquo;s card in one
            drawer on their phone.
          </p>
          <div className={styles.paths}>
            <Link href="/people" className={styles.path}>
              <span className={styles.pathSmall}>I shop locally</span>
              <span className={styles.pathBig}>
                For people <Arrow />
              </span>
            </Link>
            <Link href="/business" className={`${styles.path} ${styles.pathGold}`}>
              <span className={styles.pathSmall}>I run a shop</span>
              <span className={styles.pathBig}>
                For businesses <Arrow />
              </span>
            </Link>
          </div>
        </div>

        <div className={styles.art}>
          <Drawer3D
            fallback={
              <Drawer className={heroStyles.drawer}>
                <ZdCard shop="Sunrise Bakery (test)" saved="R8.00" tone="gold" className={`${heroStyles.card} ${heroStyles.c1}`} />
                <ZdCard shop="Kasi Coffee (test)" stamps={{ have: 5, of: 9 }} tone="plum" className={`${heroStyles.card} ${heroStyles.c2}`} />
                <ZdCard shop="Corner Store (test)" saved="R12.50" sheen className={`${heroStyles.card} ${heroStyles.c3}`} />
              </Drawer>
            }
          />
        </div>
      </div>
    </section>
  );
}
