"use client";

import { useRef } from "react";
import styles from "./TiltCard.module.css";

// Gives any card a physical 3D feel: it tilts towards the cursor, a soft highlight follows the pointer,
// and it lifts a little while hovered. Mouse/trackpad only; touch and reduced-motion users get a still card.
// Values are written straight to CSS variables (no React re-render per pointer move).
export default function TiltCard({
  children,
  className = "",
  style,
  max = 12,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  max?: number; // largest tilt in degrees
}) {
  const el = useRef<HTMLDivElement>(null);

  function move(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !el.current) return;
    const r = el.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width; // 0..1
    const y = (e.clientY - r.top) / r.height;
    el.current.style.setProperty("--rx", `${(0.5 - y) * max * 2}deg`);
    el.current.style.setProperty("--ry", `${(x - 0.5) * max * 2}deg`);
    el.current.style.setProperty("--gx", `${x * 100}%`);
    el.current.style.setProperty("--gy", `${y * 100}%`);
  }

  function leave() {
    if (!el.current) return;
    el.current.style.setProperty("--rx", "0deg");
    el.current.style.setProperty("--ry", "0deg");
  }

  return (
    <div className={`${styles.wrap} ${className}`} style={style} onPointerMove={move} onPointerLeave={leave}>
      <div ref={el} className={styles.tilt}>
        {children}
        <span className={styles.glare} aria-hidden="true" />
      </div>
    </div>
  );
}
