import Drawer from "@/components/brand/Drawer";
import ZdCard from "@/components/brand/ZdCard";
import Drawer3D from "@/components/people/Drawer3D";
import heroStyles from "@/components/people/Hero.module.css";
import styles from "./HomeHero.module.css";

// "/" section 1: the approved 3D drawer (Phiwe, 25 Nov: "this drawer with the cards to be the home page"),
// with what Zdrawer is. (Door buttons removed, Phiwe 26 Nov.) Fictional shops.
export default function HomeHero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy} data-enter>
          <h1 className={styles.title}>
            A rewards programme for your shop, ready today.
          </h1>
          {/* Hero copy approved by Phiwe, 30 Nov: shop owners first, customers second; never "small" shops. */}
          <p className={styles.lead}>
            Customers love being rewarded. With Zdrawer, every visit to your shop gives them a reason to come back.
          </p>
        </div>

        <div className={styles.art}>
          <Drawer3D
            fallback={
              <Drawer className={heroStyles.drawer}>
                <ZdCard shop="Sunrise Bakery" saved="R8.00" tone="gold" className={`${heroStyles.card} ${heroStyles.c1}`} />
                <ZdCard shop="Kasi Coffee" stamps={{ have: 5, of: 9 }} tone="plum" className={`${heroStyles.card} ${heroStyles.c2}`} />
                <ZdCard shop="Corner Store" saved="R12.50" sheen className={`${heroStyles.card} ${heroStyles.c3}`} />
              </Drawer>
            }
          />
        </div>
      </div>
    </section>
  );
}
