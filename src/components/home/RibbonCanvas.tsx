"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { isUpright } from "../stage";

/* A strip of satin along a looping path. One unit is the height of the screen. */
const vertex = /* glsl */ `
  uniform float uFrom;
  uniform float uSpan;
  uniform float uFirst;   // middle of the first loop
  uniform float uPitch;   // distance between loops
  uniform vec3 uLoop;     // width, height and depth of a loop
  uniform float uHalf;    // half the ribbon's width
  uniform float uTime;
  uniform float uSpeed;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec2 vAt;

  vec3 path(float u) {
    float a = (u - uFirst) / uPitch * 6.2831853;
    // The loops grow out of a calm line and settle again after the last one.
    float live = smoothstep(uFirst - uPitch * 1.25, uFirst - uPitch * 0.12, u)
               * (1.0 - smoothstep(uFirst + uPitch * 3.3, uFirst + uPitch * 3.9, u));
    float sway = sin(u * 3.1 + uTime * 0.6) * 0.014 + sin(u * 6.7 - uTime * 0.9) * 0.006;
    return vec3(u - uLoop.x * sin(a) * live,
                -uLoop.y * cos(a) * live + sway + (1.0 - live) * 0.05 * sin(u * 4.0),
                uLoop.z * sin(a) * live);
  }

  vec3 at(float u, float v) {
    float a = (u - uFirst) / uPitch * 6.2831853;
    vec3 c = path(u);
    vec3 along = normalize(path(u + 0.003) - path(u - 0.003));
    // The width always stands square to the path, and rolls between flat and edge on.
    vec3 flat_ = normalize(vec3(-along.y, along.x, 0.0));
    vec3 deep = normalize(cross(along, flat_));
    float roll = 0.62 - 0.34 * cos(a) + 0.16 * sin(a * 0.5 + uTime * 0.3) + uSpeed * 0.12 * sin(u * 5.0);
    vec3 w = flat_ * sin(roll) + deep * cos(roll);
    float ruffle = sin(u * 21.0 - uTime * 1.3 + v * 1.4) * 0.005 * v * v * (1.0 + abs(uSpeed) * 2.0);
    return c + w * v * uHalf + vec3(0.0, ruffle, ruffle);
  }

  void main() {
    float u = uFrom + (position.x + 0.5) * uSpan;
    float v = position.y * 2.0;
    vec3 p = at(u, v);
    const float e = 0.004;
    vec3 n = cross(at(u + e, v) - p, (at(u, v + 0.04) - p));
    vec4 m = modelViewMatrix * vec4(p, 1.0);
    vNormal = normalMatrix * n;
    vView = -m.xyz;
    vAt = vec2(u, v);
    gl_Position = projectionMatrix * m;
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  uniform float uHead;
  uniform float uHalf;
  varying vec3 vNormal;
  varying vec3 vView;
  varying vec2 vAt;

  float hash(float n) { return fract(sin(n * 91.7) * 4375.5); }
  float noise(float x) { float i = floor(x), f = fract(x); return mix(hash(i), hash(i + 1.0), f * f * (3.0 - 2.0 * f)); }

  void main() {
    // Cut on the slant, the way a ribbon is.
    if (vAt.x > uHead + vAt.y * uHalf * 0.8) discard;
    vec3 n = normalize(vNormal);
    float side = gl_FrontFacing ? 1.0 : -1.0;
    n *= side;
    // Soft pleats running along the length.
    float pleat = sin(vAt.y * 5.0 + noise(vAt.x * 3.0) * 5.0) * 0.16 + sin(vAt.y * 11.0 + noise(vAt.x * 2.0 + 9.0) * 8.0) * 0.07;
    n = normalize(n + vec3(0.0, pleat, pleat * 0.4));
    vec3 view = normalize(vView);
    vec3 light = normalize(vec3(-0.5, 0.05, 0.85));
    float d = dot(n, light) * 0.5 + 0.5;
    vec3 deep = side > 0.0 ? vec3(0.21, 0.026, 0.070) : vec3(0.40, 0.12, 0.165);
    vec3 full = side > 0.0 ? vec3(0.49, 0.095, 0.185) : vec3(0.80, 0.46, 0.45);
    vec3 c = mix(deep, full, smoothstep(0.30, 0.97, d));
    float h = max(dot(n, normalize(light + view)), 0.0);
    c += vec3(1.0, 0.72, 0.72) * (pow(h, 10.0) * 0.16 + pow(h, 60.0) * 0.34);
    // A narrow woven edge.
    c *= 1.0 - 0.16 * smoothstep(0.93, 0.95, abs(vAt.y));
    c *= 0.985 + 0.03 * noise(vAt.x * 900.0);
    gl_FragColor = vec4(c, 1.0);
  }
`;

const DISTANCE = 1.7;
const FOV = THREE.MathUtils.radToDeg(2 * Math.atan(0.5 / DISTANCE));

type Props = { along: React.RefObject<number>; active: boolean };

function Ribbon({ along }: { along: React.RefObject<number> }) {
  const size = useThree((s) => s.size);
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const last = useRef({ x: 0, speed: 0 });
  const uniforms = useMemo(
    () => ({
      uFrom: { value: 0 },
      uSpan: { value: 1 },
      uFirst: { value: 1 },
      uPitch: { value: 1 },
      uLoop: { value: new THREE.Vector3() },
      uHalf: { value: 0.1 },
      uHead: { value: 0 },
      uTime: { value: 0 },
      uSpeed: { value: 0 },
    }),
    [],
  );

  useFrame((_, raw) => {
    const u = material.current?.uniforms;
    if (!u || !group.current) return;
    const dt = Math.max(0.001, Math.min(raw, 0.05));
    const screen = size.width / size.height;
    const upright = isUpright(size.width, size.height);
    const x = along.current / size.height;
    const pitch = screen * (upright ? 0.84 : 0.46);
    const l = last.current;
    l.speed = THREE.MathUtils.damp(l.speed, THREE.MathUtils.clamp((x - l.x) / dt, -2, 2), 5, dt);
    l.x = x;

    group.current.rotation.x = 0.3;
    // Screen left is x = 0 of the track.
    group.current.position.set(-screen / 2 - x, upright ? 0.19 : 0.17, 0);
    u.uFirst.value = screen * (upright ? 1 : 0.58) + pitch * 0.42;
    u.uPitch.value = pitch;
    u.uLoop.value.set(
      pitch * (upright ? 0.34 : 0.28),
      upright ? 0.135 : 0.19,
      upright ? 0.13 : 0.2,
    );
    u.uHalf.value = upright ? 0.05 : 0.082;
    // Only the part near the screen is built, so the curve stays fine.
    u.uFrom.value = x - 0.9;
    u.uSpan.value = screen + 1.8;
    u.uHead.value = x + screen * 0.74 + Math.min(1, x / screen) * screen * 0.7;
    u.uTime.value += dt;
    u.uSpeed.value = l.speed;
  });

  return (
    <group ref={group}>
      <mesh frustumCulled={false}>
        <planeGeometry args={[1, 1, 700, 14]} />
        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          vertexShader={vertex}
          fragmentShader={fragment}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
    </group>
  );
}

export default function RibbonCanvas({ along, active }: Props) {
  return (
    <Canvas
      flat
      linear
      camera={{ fov: FOV, position: [0, 0, DISTANCE], near: 0.05, far: 10 }}
      dpr={[1, 1.75]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: true, alpha: true }}
      style={{ pointerEvents: "none" }}
    >
      <Ribbon along={along} />
    </Canvas>
  );
}
