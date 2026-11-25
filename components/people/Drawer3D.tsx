"use client";

import { useEffect, useRef, useState } from "react";
import type { CardSpec } from "./drawerScene";
import styles from "./Drawer3D.module.css";

// Hero drawer in 3D. Hover (or tap, or the keyboard button) opens it and the cards rise out.
// Three.js loads only in the browser, after the page is interactive. Until the first frame draws,
// or if WebGL is unavailable, the CSS drawer passed as `fallback` shows instead.
const CARDS: CardSpec[] = [
  { shop: "Sunrise Bakery (test)", tone: "gold", saved: "R8.00" },
  { shop: "Kasi Coffee (test)", tone: "plum", stamps: [5, 9] },
  { shop: "Corner Store (test)", tone: "purple", saved: "R12.50" },
  { shop: "Village Greens (test)", tone: "white", saved: "R10.00" },
];

export default function Drawer3D({ fallback }: { fallback: React.ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const api = useRef<{ setOpen: (o: boolean) => void; setPointer: (x: number, y: number) => void } | null>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [open, setOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const lastPointer = useRef("mouse");

  useEffect(() => {
    let disposed = false;
    let dispose = () => {};
    const el = host.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    (async () => {
      try {
        const probe = document.createElement("canvas");
        if (!probe.getContext("webgl2") && !probe.getContext("webgl")) throw new Error("no webgl");
        await document.fonts.ready;
        const { createDrawerScene } = await import("./drawerScene");
        if (disposed) return;
        const font = getComputedStyle(document.body).fontFamily;
        const s = createDrawerScene(el, CARDS, font, reduced);
        s.onFirstFrame(() => !disposed && setReady(true));
        api.current = s;
        dispose = s.dispose;
      } catch {
        if (!disposed) setFailed(true);
      }
    })();

    return () => {
      disposed = true;
      dispose();
      api.current = null;
    };
  }, []);

  useEffect(() => {
    api.current?.setOpen(open);
  }, [open, ready]);

  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || !host.current) return;
    const r = host.current.getBoundingClientRect();
    api.current?.setPointer(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
  }

  return (
    <div
      className={styles.stage}
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        setOpen(false);
        api.current?.setPointer(0, 0);
      }}
      onPointerMove={onMove}
      onPointerDown={(e) => (lastPointer.current = e.pointerType)}
      onClick={() => {
        if (lastPointer.current === "mouse") return; // mouse uses hover
        setTouched(true);
        setOpen((o) => !o);
      }}
    >
      <div ref={host} className={`${styles.canvas} ${ready ? styles.on : ""}`} aria-hidden="true" />
      {(!ready || failed) && <div className={styles.fallback}>{fallback}</div>}

      <button
        type="button"
        className={styles.toggle}
        aria-pressed={open}
        onClick={(e) => {
          e.stopPropagation();
          setTouched(true);
          setOpen((o) => !o);
        }}
      >
        {open ? "Close the drawer" : "Open the drawer"}
      </button>

      <p className={`${styles.hint} ${open || touched ? styles.hintOff : ""}`} aria-hidden="true">
        <span className={styles.mouse}>Hover</span>
        <span className={styles.touch}>Tap</span> to open your drawer
      </p>
    </div>
  );
}
