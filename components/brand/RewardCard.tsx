import styles from "./RewardCard.module.css";

// One fictional programme card. Reused in the hero, the swap section and the business page.
export type CardTone = "violet" | "lilac" | "plum" | "night";
export type CardIcon = "leaf" | "cup" | "bread" | "none";

type Props = {
  name: string; // e.g. "Village Greens" (fictional)
  tone: CardTone;
  icon?: CardIcon;
  code?: string; // masked identifier, e.g. "NBK · 2847"
  className?: string; // lets the parent position/rotate the card
};

export default function RewardCard({ name, tone, icon = "none", code, className = "" }: Props) {
  return (
    // Outer div = the "container" whose width the text sizes are measured against; inner div = the visible card.
    <div className={`${styles.card} ${className}`} aria-label={`${name.replace("\n", " ")} rewards card`}>
      <div className={`${styles.face} ${styles[tone]}`}>
        <span className={styles.label}>Rewards card</span>
        <span className={styles.name}>{name}</span>
        {icon !== "none" && <CardGlyph icon={icon} />}
        <span className={styles.brand}>Zdrawer</span>
        {code && <span className={styles.code}>{code}</span>}
      </div>
    </div>
  );
}

function CardGlyph({ icon }: { icon: Exclude<CardIcon, "none"> }) {
  const paths: Record<typeof icon, React.ReactNode> = {
    leaf: (
      <>
        <path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15" />
        <path d="M5 19 13 11" />
      </>
    ),
    cup: (
      <>
        <path d="M5 11h11v3a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5z" />
        <path d="M16 12h1.5a2 2 0 0 1 0 4H16" />
        <path d="M9 4c-1 1 1 2 0 3.5M12.5 4c-1 1 1 2 0 3.5" />
      </>
    ),
    bread: (
      <>
        <path d="M3 16c0-4 3-7 5-7 .8-2 2.4-3 4-3s3.2 1 4 3c2 0 5 3 5 7z" />
        <path d="M9 16c0-2 .5-4 1.5-6M15 16c0-2-.5-4-1.5-6" />
      </>
    ),
  };
  return (
    <svg className={styles.glyph} viewBox="0 0 24 24" aria-hidden="true">
      {paths[icon]}
    </svg>
  );
}
