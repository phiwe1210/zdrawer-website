import styles from "./Drawer.module.css";

// The Zdrawer signature object: an open purple drawer with a yellow handle.
// Whatever is passed as children (reward cards) sits inside, behind the front panel.
export default function Drawer({ children, className = "" }: { children?: React.ReactNode; className?: string }) {
  return (
    <div className={`${styles.drawer} ${className}`}>
      <div className={styles.back} />
      <div className={styles.contents}>{children}</div>
      <div className={styles.rim} />
      <div className={styles.front}>
        <span className={styles.handle} />
      </div>
    </div>
  );
}
