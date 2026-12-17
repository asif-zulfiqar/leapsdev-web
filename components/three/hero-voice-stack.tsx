"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* ---------------------------------------------------------------------------
   "A voice through every layer": a caller's waveform (instanced bars) travels
   left to right through five glass layers of the voice stack. Each layer lights
   up while the speech passes through it. Before the noise-cancellation layer the
   wave is ragged and noisy; after it, clean. Loaded lazily by hero-sphere-loader
   (desktop only, never under reduced motion); phones get the static render.
   ------------------------------------------------------------------------ */

const LAYERS = ["Telephony", "Noise cancellation", "Speech-to-text", "LLM", "Text-to-speech"];
const LAYER_X = [-2.4, -1.2, 0, 1.2, 2.4];
const X_MIN = -3.5;
const X_MAX = 3.5;
const BARS = 240;
const SPEED = 3.4; // units per second the speech travels
const NOISE_CUT = LAYER_X[1]!; // after this x the signal is clean

/** Speech-like loop: [duration in s, speaking?]. */
const SCRIPT: [number, boolean][] = [
  [1.9, true],
  [0.7, false],
  [1.4, true],
  [1.0, false],
  [2.3, true],
  [0.9, false],
];
const LOOP = SCRIPT.reduce((t, [d]) => t + d, 0);

function voiceLevel(t: number) {
  let x = ((t % LOOP) + LOOP) % LOOP;
  for (const [d, speaking] of SCRIPT) {
    if (x < d) {
      if (!speaking) return 0.04;
      const syllables = Math.abs(Math.sin(t * 7.3)) * 0.6 + Math.abs(Math.sin(t * 2.9 + 1.3)) * 0.4;
      const fade = Math.min(1, x / 0.2, (d - x) / 0.2);
      return 0.1 + 0.9 * syllables * fade;
    }
    x -= d;
  }
  return 0.04;
}

function token(name: string, fallback: string) {
  if (typeof document === "undefined") return new THREE.Color(fallback);
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new THREE.Color(value || fallback);
}

/** A label drawn on a canvas, shown as a sprite so it always faces the camera. */
function labelTexture(index: string, text: string, muted = false) {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (index) {
    ctx.font = "600 34px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillStyle = "rgba(127,205,182,0.85)";
    ctx.fillText(index, 320, 34);
  }
  ctx.font = `600 ${muted ? 40 : 50}px Satoshi, ui-sans-serif, system-ui, sans-serif`;
  ctx.fillStyle = muted ? "rgba(236,247,243,0.55)" : "rgba(236,247,243,0.95)";
  ctx.fillText(text, 320, index ? 88 : 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Deterministic hash noise so the noisy section flickers without Math.random every frame. */
function hash(n: number) {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  const bars = useRef<THREE.InstancedMesh>(null);
  const panelFills = useRef<THREE.Mesh[]>([]);
  const panelEdges = useRef<THREE.LineLoop[]>([]);
  const levels = useRef(new Float32Array(BARS));
  const pointer = useRef({ x: 0, y: 0 });

  const assets = useMemo(() => {
    const deep = token("--color-brand-600", "#2b9077");
    const bright = token("--color-brand-300", "#7fcdb6");
    const pale = token("--color-brand-50", "#ecf7f3");

    const barGeo = new THREE.BoxGeometry(0.016, 1, 0.016);
    const barMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });

    const shape = roundedRect(1.55, 2.3, 0.14);
    const fillGeo = new THREE.ShapeGeometry(shape, 8);
    const edgePts = shape.getPoints(24).map((p) => new THREE.Vector3(p.x, p.y, 0));
    const edgeGeo = new THREE.BufferGeometry().setFromPoints(edgePts);

    const fillMats = LAYERS.map(
      () => new THREE.MeshBasicMaterial({ color: bright, transparent: true, opacity: 0.04, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    const edgeMats = LAYERS.map(
      () => new THREE.LineBasicMaterial({ color: bright, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending }),
    );
    const labelMats = LAYERS.map(
      (name, i) => new THREE.SpriteMaterial({ map: labelTexture(String(i + 1).padStart(2, "0"), name), transparent: true, depthWrite: false }),
    );

    // Floor grid that fades out at the edges.
    const grid = new THREE.GridHelper(12, 36, bright, bright);
    const gridMat = grid.material as THREE.LineBasicMaterial;
    gridMat.transparent = true;
    gridMat.opacity = 0.07;
    gridMat.depthWrite = false;

    // A thin axis line the speech travels along.
    const axisGeo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(X_MIN, 0, 0), new THREE.Vector3(X_MAX, 0, 0)]);
    const axisMat = new THREE.LineBasicMaterial({ color: bright, transparent: true, opacity: 0.18 });
    const axis = new THREE.Line(axisGeo, axisMat);

    // Dust.
    const dustCount = 260;
    const dust = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dust.set([(hash(i) - 0.5) * 9, (hash(i + 99) - 0.5) * 4, (hash(i + 7) - 0.5) * 5], i * 3);
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
    const dustMat = new THREE.PointsMaterial({ color: bright, size: 0.018, transparent: true, opacity: 0.35, depthWrite: false, blending: THREE.AdditiveBlending });

    return { deep, bright, pale, barGeo, barMat, fillGeo, edgeGeo, fillMats, edgeMats, labelMats, grid, axis, axisGeo, axisMat, dustGeo, dustMat };
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      const a = assets;
      [a.barGeo, a.fillGeo, a.edgeGeo, a.axisGeo, a.dustGeo, a.grid.geometry].forEach((g) => g.dispose());
      [a.barMat, a.axisMat, a.dustMat, a.grid.material as THREE.Material, ...a.fillMats, ...a.edgeMats].forEach((m) => m.dispose());
      a.labelMats.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
    };
  }, [assets]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const mesh = bars.current;
    if (!mesh) return;
    const lv = levels.current;

    for (let i = 0; i < BARS; i++) {
      const x = X_MIN + (i / (BARS - 1)) * (X_MAX - X_MIN);
      const travel = (x - X_MIN) / SPEED; // how long ago this speech left the caller
      const env = voiceLevel(t - travel);
      const carrier = 0.35 + 0.65 * Math.abs(Math.sin(x * 9.0 - t * 5.0) * Math.cos(x * 3.3 + t * 1.7));
      let target = env * carrier;
      if (x < NOISE_CUT) {
        // Ragged, noisy line audio before noise cancellation.
        const n = hash(i * 13.37 + Math.floor(t * 18));
        target = target * (0.75 + n * 0.5) + 0.07 + n * 0.1;
      }
      lv[i] = lv[i]! + (target - lv[i]!) * Math.min(1, delta * 14);
      const h = 0.04 + lv[i]! * 1.55;
      dummy.position.set(x, 0, 0);
      dummy.scale.set(1, h, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      const mix = THREE.MathUtils.clamp((x - X_MIN) / (X_MAX - X_MIN), 0, 1);
      color.copy(assets.deep).lerp(x < NOISE_CUT ? assets.deep : assets.bright, x < NOISE_CUT ? 0 : 0.4 + mix * 0.6);
      color.multiplyScalar(0.55 + lv[i]! * 0.9);
      mesh.setColorAt(i, color);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    // Each layer glows with the speech energy passing through it.
    LAYER_X.forEach((lx, k) => {
      const idx = Math.round(((lx - X_MIN) / (X_MAX - X_MIN)) * (BARS - 1));
      let e = 0;
      for (let j = -6; j <= 6; j++) e = Math.max(e, lv[THREE.MathUtils.clamp(idx + j, 0, BARS - 1)] ?? 0);
      const fill = panelFills.current[k]?.material as THREE.MeshBasicMaterial | undefined;
      const edge = panelEdges.current[k]?.material as THREE.LineBasicMaterial | undefined;
      if (fill) fill.opacity = 0.025 + e * 0.12;
      if (edge) edge.opacity = 0.22 + e * 0.7;
    });

    if (group.current) {
      const g = group.current;
      g.rotation.y += (-0.5 + pointer.current.x * 0.1 + Math.sin(t * 0.25) * 0.04 - g.rotation.y) * Math.min(1, delta * 2.5);
      g.rotation.x += (0.16 + pointer.current.y * 0.05 - g.rotation.x) * Math.min(1, delta * 2.5);
    }
  });

  return (
    <group ref={group} rotation={[0.16, -0.5, 0]} position={[-0.15, -0.1, 0]}>
      <primitive object={assets.grid} position={[0, -1.35, 0]} />
      <primitive object={assets.axis} />
      <instancedMesh ref={bars} args={[assets.barGeo, assets.barMat, BARS]} frustumCulled={false} />
      {LAYER_X.map((x, k) => (
        <group key={LAYERS[k]} position={[x, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <mesh
            ref={(el) => {
              if (el) panelFills.current[k] = el;
            }}
            geometry={assets.fillGeo}
            material={assets.fillMats[k]}
          />
          <lineLoop
            ref={(el) => {
              if (el) panelEdges.current[k] = el;
            }}
            geometry={assets.edgeGeo}
            material={assets.edgeMats[k]}
          />
        </group>
      ))}
      {LAYER_X.map((x, k) => (
        <sprite key={`l-${k}`} material={assets.labelMats[k]} position={[x, k % 2 === 1 ? -1.62 : 1.52, 0]} scale={[1.75, 0.35, 1]} />
      ))}
      <points geometry={assets.dustGeo} material={assets.dustMat} />
    </group>
  );
}

/** The canvas. Renders only while on screen; transparent so the page glow shows through. */
export default function HeroVoiceStack({ onReady }: { onReady?: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_48%,black_62%,transparent_100%)]">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.75, 7.6], fov: 40 }}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: true }}
        onCreated={() => onReady?.()}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
