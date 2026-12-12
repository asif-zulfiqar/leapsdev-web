"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

/* ---------------------------------------------------------------------------
   Audio-reactive waveform sphere. Points on a Fibonacci sphere, pushed outward by
   a noise field scaled by a scripted "voice level" (speech bursts and pauses on a
   loop), with three latitude rings that breathe with it. Teal from the CSS tokens.
   Loaded lazily (desktop only, never under reduced motion) by hero-sphere-loader.
   ------------------------------------------------------------------------ */

const COUNT = 4200;

/** Speech-like loop: [duration in s, speaking?]. Levels inside a burst come from syllable-rate sines. */
const SCRIPT: [number, boolean][] = [
  [2.2, true],
  [0.8, false],
  [1.6, true],
  [1.2, false],
  [2.8, true],
  [0.9, false],
];
const LOOP = SCRIPT.reduce((t, [d]) => t + d, 0);

function voiceLevel(t: number) {
  let x = t % LOOP;
  for (const [d, speaking] of SCRIPT) {
    if (x < d) {
      if (!speaking) return 0.06;
      const syllables = Math.abs(Math.sin(t * 8.7)) * 0.6 + Math.abs(Math.sin(t * 3.1 + 1.3)) * 0.4;
      const fade = Math.min(1, x / 0.25, (d - x) / 0.25); // ease in/out of each burst
      return 0.12 + 0.88 * syllables * fade;
    }
    x -= d;
  }
  return 0.06;
}

function tokenColor(name: string, fallback: THREE.ColorRepresentation) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new THREE.Color(value || fallback);
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uLevel;
  uniform float uSize;
  attribute float aSeed;
  varying float vLift;
  void main() {
    vec3 p = position;
    float n = sin(p.x * 3.8 + uTime * 1.7) * sin(p.y * 4.6 + uTime * 1.3) * sin(p.z * 3.2 + uTime * 0.9);
    float ripple = sin(p.y * 9.0 - uTime * 4.0 + aSeed * 6.2831) * 0.5 + 0.5;
    float lift = uLevel * (0.55 * n + 0.45 * ripple) * 0.22 + 0.012 * sin(uTime * 0.8 + aSeed * 6.2831);
    vLift = clamp(lift * 5.0, 0.0, 1.0);
    vec4 mv = modelViewMatrix * vec4(p * (1.0 + lift), 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.8 + vLift * 1.6) / -mv.z;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uDeep;
  uniform vec3 uBright;
  varying float vLift;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.0, d) * (0.35 + 0.65 * vLift);
    gl_FragColor = vec4(mix(uDeep, uBright, vLift), alpha);
  }
`;

function fibonacciSphere(count: number) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    positions.set([Math.cos(theta) * r, y, Math.sin(theta) * r], i * 3);
    seeds[i] = (i * 0.618034) % 1;
  }
  return { positions, seeds };
}

function Sphere() {
  const group = useRef<THREE.Group>(null);
  const points = useRef<THREE.Points>(null);
  const level = useRef(0);
  const rings = useRef<THREE.LineLoop[]>([]);

  const { geometry, material, ringGeometry, ringMaterial } = useMemo(() => {
    const { positions, seeds } = fibonacciSphere(COUNT);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uLevel: { value: 0 },
        uSize: { value: 26 },
        uDeep: { value: tokenColor("--color-brand-600", "teal") },
        uBright: { value: tokenColor("--color-brand-300", "aquamarine") },
      },
    });
    const ring = new Float32Array(129 * 3);
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      ring.set([Math.cos(a), 0, Math.sin(a)], i * 3);
    }
    const ringGeometry = new THREE.BufferGeometry();
    ringGeometry.setAttribute("position", new THREE.BufferAttribute(ring, 3));
    const ringMaterial = new THREE.LineBasicMaterial({
      color: tokenColor("--color-brand-300", "aquamarine"),
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    return { geometry, material, ringGeometry, ringMaterial };
  }, []);

  useEffect(
    () => () => {
      geometry.dispose();
      material.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
    },
    [geometry, material, ringGeometry, ringMaterial],
  );

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    level.current += (voiceLevel(t) - level.current) * Math.min(1, delta * 9); // smooth like a VU meter
    // Uniforms are updated through the rendered object (refs), not the memoised material itself.
    const shader = points.current?.material as THREE.ShaderMaterial | undefined;
    if (shader) {
      shader.uniforms.uTime!.value = t;
      shader.uniforms.uLevel!.value = level.current;
    }
    if (group.current) group.current.rotation.y += delta * 0.09;
    rings.current.forEach((ring, i) => {
      const lat = [-0.45, 0, 0.45][i]!;
      const r = Math.sqrt(1 - lat * lat) * (1.12 + level.current * 0.06 * (i === 1 ? 1.4 : 1));
      ring.scale.set(r, 1, r);
    });
  });

  return (
    <group ref={group} rotation={[0.32, 0, -0.12]}>
      <points ref={points} geometry={geometry} material={material} />
      {[-0.45, 0, 0.45].map((lat, i) => (
        <lineLoop
          key={lat}
          ref={(el) => {
            if (el) rings.current[i] = el;
          }}
          geometry={ringGeometry}
          material={ringMaterial}
          position={[0, lat * 1.12, 0]}
        />
      ))}
    </group>
  );
}

/** The canvas. Renders only while on screen; transparent so the page glow shows through. */
export default function HeroSphere({ onReady }: { onReady?: () => void }) {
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
    <div ref={wrap} className="absolute inset-0">
      <Canvas
        frameloop={visible ? "always" : "never"}
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 3.4], fov: 42 }}
        gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
        onCreated={() => onReady?.()}
      >
        <Sphere />
      </Canvas>
    </div>
  );
}
