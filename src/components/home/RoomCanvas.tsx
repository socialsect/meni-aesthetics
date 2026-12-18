"use client";

import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { roomFragment } from "../galleryShader";
import { vertexShader } from "../silkShader";

function Room() {
  const size = useThree((s) => s.size);
  const material = useRef<THREE.ShaderMaterial>(null);
  const at = useRef<number | null>(null);
  const uniforms = useMemo(
    () => ({
      uView: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uTurn: { value: 0 },
    }),
    [],
  );
  useFrame((_, raw) => {
    const u = material.current?.uniforms;
    if (!u) return;
    const dt = Math.min(raw, 0.05);
    // Scrolling drifts the curtain sideways a little.
    const to = (scrollY / innerHeight) % 50;
    at.current = THREE.MathUtils.damp(at.current ?? to, to, 4, dt);
    u.uView.value.set(size.width, size.height);
    u.uTime.value += dt * 1.6;
    u.uTurn.value = at.current;
  });
  return (
    <mesh frustumCulled={false}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={roomFragment}
        depthTest={false}
        toneMapped={false}
      />
    </mesh>
  );
}

/** The wine satin from the treatments, hanging behind the booking form. */
export default function RoomCanvas({ active }: { active: boolean }) {
  return (
    <Canvas
      flat
      linear
      dpr={1}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: false }}
      style={{ pointerEvents: "none" }}
    >
      <Room />
    </Canvas>
  );
}
