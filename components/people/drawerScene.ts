// Three.js scene for the "/" hero: an open purple drawer (the brand mark) holding four pearlescent
// digital cards. setOpen(true) slides the drawer out and the cards rise and fan towards the viewer.
// Plain module (no React) so the component can load it lazily. All shops and amounts are fictional.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type CardSpec = {
  shop: string;
  tone: "purple" | "plum" | "gold" | "white";
  saved?: string;
  stamps?: [number, number];
};

const TONES = {
  purple: { face: "#723cd6", facet: "#8f8cf0", ink: "#fcffff", body: "#6a34cc" },
  plum: { face: "#2e1850", facet: "#4a2c7d", ink: "#fcffff", body: "#2a1548" },
  gold: { face: "#edb158", facet: "#f3c47d", ink: "#121214", body: "#e2a54a" },
  white: { face: "#fcffff", facet: "#ece4fb", ink: "#723cd6", body: "#f1ecfd" },
} as const;

const CW = 0.62; // card width (scene units)
const CH = 0.95; // card height

export function createDrawerScene(host: HTMLElement, cards: CardSpec[], fontFamily: string, reduced: boolean) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping; // keeps brand colours true
  renderer.toneMappingExposure = 0.95;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env;
  scene.environmentIntensity = 0.45;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 1.35, 5.0);
  camera.lookAt(0, 0.78, 0);

  // Lights: warm key from the left, cool purple rim from behind
  const key = new THREE.DirectionalLight("#fff1e0", 1.3);
  key.position.set(-3, 4, 4);
  const rim = new THREE.DirectionalLight("#b597f5", 2.2);
  rim.position.set(3, 2.5, -3);
  scene.add(key, rim, new THREE.AmbientLight("#ffffff", 0.25));

  const disposables: { dispose: () => void }[] = [env, pmrem];
  const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

  const root = new THREE.Group();
  scene.add(root);

  const W = 2.7, H = 0.86, T = 0.08, D = 1.3;
  const box = (w: number, h: number, d: number, r = 0.03) => track(new RoundedBoxGeometry(w, h, d, 3, r));

  // ---------- drawer (purple tray + front panel + gold handle) ----------
  const purple = track(new THREE.MeshPhysicalMaterial({ color: "#723cd6", roughness: 0.45, clearcoat: 0.5, clearcoatRoughness: 0.3 }));
  const purpleFront = track(new THREE.MeshPhysicalMaterial({ color: "#7d47e0", roughness: 0.4, clearcoat: 0.6, clearcoatRoughness: 0.25 }));
  const gold = track(new THREE.MeshPhysicalMaterial({ color: "#edb158", roughness: 0.3, metalness: 0.35, clearcoat: 1 }));
  const drawer = new THREE.Group();
  const dw = W - 2 * T - 0.04, dh = H - 2 * T - 0.06, dd = D - 0.14, dt = 0.05;
  const part = (g: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number) => {
    const m = new THREE.Mesh(g, mat);
    m.position.set(x, y, z);
    drawer.add(m);
    return m;
  };
  part(box(dw, dt, dd), purple, 0, dt / 2, -dd / 2); // floor
  part(box(dt, dh * 0.8, dd), purple, -dw / 2 + dt / 2, (dh * 0.8) / 2, -dd / 2);
  part(box(dt, dh * 0.8, dd), purple, dw / 2 - dt / 2, (dh * 0.8) / 2, -dd / 2);
  part(box(dw, dh * 0.8, dt), purple, 0, (dh * 0.8) / 2, -dd + dt / 2);
  part(box(dw + 0.12, dh + 0.06, 0.1, 0.04), purpleFront, 0, (dh + 0.06) / 2 - 0.01, 0.05); // front panel
  part(box(0.62, 0.075, 0.07, 0.03), gold, 0, dh * 0.5, 0.13); // handle
  drawer.position.y = T + 0.01;
  root.add(drawer);

  // ---------- cards ----------
  const cardGeo = box(CW, CH, 0.02, 0.05);
  const faceGeo = track(new THREE.PlaneGeometry(CW - 0.004, CH - 0.004));
  const cardMeshes = cards.map((spec, i) => {
    const tone = TONES[spec.tone];
    const g = new THREE.Group();
    const body = new THREE.Mesh(
      cardGeo,
      track(
        new THREE.MeshPhysicalMaterial({
          color: tone.body,
          roughness: 0.3,
          metalness: 0.1,
          clearcoat: 1,
          clearcoatRoughness: 0.15,
          iridescence: 0.45,
          iridescenceIOR: 1.35,
          iridescenceThicknessRange: [180, 520],
        }),
      ),
    );
    const tex = track(faceTexture(spec, fontFamily));
    tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const face = new THREE.Mesh(
      faceGeo,
      track(
        new THREE.MeshPhysicalMaterial({
          map: tex,
          transparent: true,
          roughness: 0.38,
          clearcoat: 0.9,
          clearcoatRoughness: 0.2,
          iridescence: 0.35, // restrained pearlescent glint
          iridescenceIOR: 1.3,
        }),
      ),
    );
    face.position.z = 0.0105;
    g.add(body, face);
    drawer.add(g);
    return { g, i };
  });

  // Soft floor shadow
  const shadowTex = track(radialTexture());
  const shadow = new THREE.Mesh(
    track(new THREE.PlaneGeometry(4.4, 2.4)),
    track(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0.85 })),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(0, 0.001, -0.2);
  root.add(shadow);

  // ---------- motion ----------
  let target = 0; // 0 = resting, 1 = open
  let t = reduced ? 0 : 0;
  let px = 0, py = 0, tpx = 0, tpy = 0;
  const n = cards.length;
  const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);

  function layout() {
    drawer.position.z = 0.4 * ease(t); // slides towards the viewer as it opens
    for (const { g, i } of cardMeshes) {
      const p = ease(t * 1.25 - i * 0.07); // slight stagger
      const centred = i - (n - 1) / 2;
      const restZ = -0.95 + i * 0.2;
      g.position.set(
        centred * (0.3 + 0.25 * p),
        0.08 + CH / 2 + 0.06 + 0.72 * p - Math.abs(centred) * 0.06 * p, // outer corners stay clear of the drawer front
        restZ + (0.34 - i * 0.06) * p, // stays behind the drawer front (z ≈ 0) while rising
      );
      g.rotation.set(-0.12 + 0.1 * p, centred * -0.12 * p, -centred * (0.05 + 0.11 * p));
    }
    root.rotation.y = -0.18 + px * 0.16;
    root.rotation.x = py * 0.05;
  }

  // ---------- sizing + loop ----------
  function resize() {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the whole fan in frame on narrow screens
    camera.position.z = w / h < 1.2 ? 5.0 * Math.min(1.7, 1.2 / (w / h)) : 5.0;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();

  let raf = 0, last = performance.now(), visible = true, firstFrame: (() => void) | null = null;
  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const k = reduced ? 1 : 1 - Math.exp(-dt * 5.5);
    t += (target - t) * k;
    px += (tpx - px) * (reduced ? 1 : 1 - Math.exp(-dt * 4));
    py += (tpy - py) * (reduced ? 1 : 1 - Math.exp(-dt * 4));
    layout();
    renderer.render(scene, camera);
    if (firstFrame) {
      firstFrame();
      firstFrame = null;
    }
  }
  raf = requestAnimationFrame(frame);

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    last = performance.now();
  });
  io.observe(host);

  return {
    setOpen(open: boolean) {
      target = open ? 1 : 0;
    },
    setPointer(x: number, y: number) {
      if (reduced) return;
      tpx = x;
      tpy = y;
    },
    onFirstFrame(cb: () => void) {
      firstFrame = cb;
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

// ---------- textures ----------

function faceTexture(spec: CardSpec, font: string) {
  const w = 620, h = 950, r = 50;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const tone = TONES[spec.tone];

  g.save();
  roundRect(g, 0, 0, w, h, r);
  g.clip();
  g.fillStyle = tone.face;
  g.fillRect(0, 0, w, h);
  // periwinkle diagonal facet
  g.fillStyle = tone.facet;
  g.globalAlpha = 0.9;
  g.beginPath();
  g.moveTo(0, h);
  g.lineTo(0, h * 0.78);
  g.lineTo(w, h * 0.46);
  g.lineTo(w, h);
  g.closePath();
  g.fill();
  // fine dot texture
  g.globalAlpha = 0.13;
  g.fillStyle = tone.ink;
  for (let y = 40; y < h * 0.42; y += 28)
    for (let x = 40; x < w * 0.66; x += 28) {
      if (x / w + y / h > 0.75) continue;
      g.beginPath();
      g.arc(x, y, 3.2, 0, Math.PI * 2);
      g.fill();
    }
  g.globalAlpha = 1;

  // amber initial badge
  const initial = spec.shop.replace(/^the\s+/i, "").charAt(0).toUpperCase();
  g.fillStyle = spec.tone === "gold" ? "#121214" : "#edb158";
  g.beginPath();
  g.arc(110, 115, 56, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = spec.tone === "gold" ? "#edb158" : "#121214";
  g.font = `800 60px ${font}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(initial, 110, 118);

  // name, amount, stamps
  g.textAlign = "left";
  g.textBaseline = "alphabetic";
  g.fillStyle = tone.ink;
  g.font = `700 54px ${font}`;
  wrap(g, spec.shop, 56, 270, w - 110, 62);
  if (spec.saved) {
    g.font = `800 104px ${font}`;
    g.fillText(spec.saved, 52, 470);
    g.font = `600 40px ${font}`;
    g.fillText("saved", 56, 525);
  }
  if (spec.stamps) {
    const [have, of] = spec.stamps;
    for (let i = 0; i < of; i++) {
      const x = 76 + (i % 5) * 62, y = 720 + Math.floor(i / 5) * 62;
      g.beginPath();
      g.arc(x, y, 22, 0, Math.PI * 2);
      g.lineWidth = 5;
      g.strokeStyle = tone.ink;
      if (i < have) {
        g.fillStyle = tone.ink;
        g.fill();
      } else {
        g.globalAlpha = 0.6;
        g.stroke();
        g.globalAlpha = 1;
      }
    }
  }
  g.font = `600 32px ${font}`;
  g.globalAlpha = 0.85;
  g.fillStyle = tone.ink;
  g.fillText("…123 · Zdrawer", 56, h - 56);
  g.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function radialTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(128, 128, 8, 128, 128, 128);
  grad.addColorStop(0, "rgba(5,2,10,0.75)");
  grad.addColorStop(1, "rgba(5,2,10,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

function wrap(g: CanvasRenderingContext2D, text: string, x: number, y: number, max: number, lh: number) {
  const words = text.split(" ");
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (g.measureText(test).width > max && line) {
      g.fillText(line, x, y);
      line = word;
      y += lh;
    } else line = test;
  }
  g.fillText(line, x, y);
}
