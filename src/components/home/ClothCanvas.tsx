"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { vertexShader } from "../silkShader";

/*
  Skin, drawn in satin. Left of the split the cloth is creased, stained or pitted.
  Right of it the cloth has been pressed, and the split pushes a small roll ahead of it.
*/
const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform vec2 uView;
  uniform float uTime;
  uniform float uSplit;
  uniform vec3 uKind;   // lines, pigment, texture

  float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) { return noise(p) * 0.55 + noise(p * 2.1 + 7.0) * 0.28 + noise(p * 4.3 + 3.0) * 0.17; }

  // Softer, and turned between layers, so stains have no corners.
  float soft(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float cloud(vec2 p) {
    mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
    float s = soft(p) * 0.5; p = m * p; s += soft(p) * 0.26; p = m * p; s += soft(p) * 0.15; p = m * p;
    return s + soft(p) * 0.09;
  }

  float crease(vec2 p, float freq, float seed) {
    float y = p.y * freq + fbm(p * vec2(1.4, 1.1) + seed) * 2.6 + p.x * 0.5;
    float near = abs(fract(y) - 0.5);
    float part = smoothstep(0.38, 0.66, noise(vec2(p.x * 1.7 + floor(y) * 7.3, floor(y) * 3.1 + seed)));
    return exp(-near * near * 190.0) * part;
  }
  float pits(vec2 p) {
    p += vec2(soft(p * 1.7), soft(p * 1.7 + 8.0)) * 0.3;
    vec2 i = floor(p), f = fract(p);
    float h = 0.0;
    for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
      vec2 o = vec2(float(x), float(y));
      float r = hash(i + o);
      vec2 c = o + 0.5 + 0.84 * vec2(hash(i + o + 3.7) - 0.5, hash(i + o + 9.2) - 0.5) - f;
      float s = mix(0.12, 0.34, hash(i + o + 5.1)) * step(0.38, r);
      if (s > 0.0) h += (1.0 - smoothstep(0.0, s * 1.25, length(c) + (soft(c * 3.0 + r * 40.0) - 0.5) * s * 0.5)) * s * 2.6;
    }
    return h;
  }
  float worn(float x) { return 1.0 - smoothstep(uSplit - 0.012, uSplit + 0.03, x); }

  float height(vec2 p, float aspect) {
    float x = p.x / aspect;
    float k = worn(x);
    float h = fbm(p * vec2(1.0, 0.7) + vec2(uTime * 0.02, 0.0)) * 0.16;
    h += sin(p.x * 2.2 + p.y * 1.5 + fbm(p) * 3.0) * 0.016;
    float lines = -crease(p, 5.0, 0.0) * 0.019 - crease(p + 3.0, 11.0, 4.0) * 0.0065;
    float rough = -pits(p * 9.0) * 0.0105 - cloud(p * 20.0) * 0.006;
    h += k * (lines * uKind.x + rough * uKind.z + (cloud(p * 16.0) - 0.5) * 0.004 * uKind.y);
    float roll = (x - uSplit + 0.012) / 0.016;
    h += exp(-roll * roll) * 0.011;
    return h;
  }

  void main() {
    float aspect = uView.x / uView.y;
    vec2 p = vec2(vUv.x * aspect, vUv.y);
    const float e = 0.0022;
    float h = height(p, aspect);
    vec2 g = vec2(height(p + vec2(e, 0.0), aspect) - h, height(p + vec2(0.0, e), aspect) - h) / e;
    vec3 n = normalize(vec3(-g * 1.7, 1.0));
    vec3 light = normalize(vec3(-0.55, 0.6, 0.6));
    float k = worn(vUv.x);

    vec3 tint = mix(vec3(0.93, 0.765, 0.69), vec3(0.885, 0.69, 0.615), k);
    // Pigment soaks in, darker in the middle of each patch.
    float patchy = cloud(p * 3.2 + 11.0);
    float stain = smoothstep(0.50, 0.64, patchy) * 0.85 + smoothstep(0.64, 0.72, cloud(p * 13.0 + 5.0)) * 0.6;
    tint = mix(tint, vec3(0.60, 0.36, 0.28), clamp(stain, 0.0, 1.0) * 0.62 * k * uKind.y);
    tint = mix(tint, vec3(0.80, 0.50, 0.46), min(pits(p * 9.0), 1.0) * 0.6 * k * uKind.z);

    float d = dot(n, light);
    vec3 c = mix(tint * vec3(0.66, 0.54, 0.52), tint, smoothstep(0.05, 0.92, d));
    float s = max(dot(n, normalize(light + vec3(0.0, 0.0, 1.0))), 0.0);
    c += vec3(1.0, 0.94, 0.9) * (pow(s, 18.0) * 0.10 + pow(s, 90.0) * mix(0.13, 0.05, k));
    c *= 0.988 + 0.024 * noise(vec2(p.x * 60.0, p.y * 620.0));
    c += (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) / 150.0;
    gl_FragColor = vec4(c, 1.0);
  }
`;

type Props = { split: React.RefObject<number>; kind: number; active: boolean };

function Cloth({ split, kind }: Omit<Props, "active">) {
  const size = useThree((s) => s.size);
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(
    () => ({
      uView: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uSplit: { value: 0.5 },
      uKind: { value: new THREE.Vector3(1, 0, 0) },
    }),
    [],
  );
  useFrame((_, raw) => {
    const u = material.current?.uniforms;
    if (!u) return;
    const dt = Math.min(raw, 0.05);
    u.uView.value.set(size.width, size.height);
    u.uTime.value += dt;
    u.uSplit.value = split.current;
    const k = u.uKind.value as THREE.Vector3;
    k.set(
      THREE.MathUtils.damp(k.x, kind === 0 ? 1 : 0, 5, dt),
      THREE.MathUtils.damp(k.y, kind === 1 ? 1 : 0, 5, dt),
      THREE.MathUtils.damp(k.z, kind === 2 ? 1 : 0, 5, dt),
    );
  });
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragment}
        depthTest={false}
        toneMapped={false}
      />
    </mesh>
  );
}

export default function ClothCanvas({ split, kind, active }: Props) {
  return (
    <Canvas
      flat
      linear
      dpr={[1, 1.5]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: false }}
      style={{ pointerEvents: "none" }}
    >
      <Cloth split={split} kind={kind} />
    </Canvas>
  );
}
