"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { fragmentShader, vertexShader } from "./silkShader";
import { galleryFragment, galleryVertex, roomFragment } from "./galleryShader";
import { COVER_GONE, COVER_START, isUpright, pictureFrame, type Stage } from "./stage";
import { treatments } from "./treatments";

/** The file is the portrait plus its backdrop, continued to the right. */
const FILE_ASPECT = 1.8;
const PORTRAIT = 0.463;
const { lerp, damp } = THREE.MathUtils;

type Props = { stage: React.RefObject<Stage>; active: boolean; onReady: () => void };

function Silk({ stage, src, onReady }: Omit<Props, "active"> & { src: string }) {
  const photo = useLoader(THREE.TextureLoader, src);
  const size = useThree((s) => s.size);
  const material = useRef<THREE.ShaderMaterial>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const pointer = useRef({ x: 0.5, y: 0.5, push: 0, tx: 0.5, ty: 0.5, tpush: 0 });
  const announced = useRef(false);

  const uniforms = useMemo(
    () => ({
      uPhoto: { value: photo },
      uView: { value: new THREE.Vector2(1, 1) },
      uImgScale: { value: new THREE.Vector2(1, 1) },
      uImgOffset: { value: new THREE.Vector2() },
      uTime: { value: 0 },
      uCover: { value: COVER_START },
      uUpright: { value: 0 },
      uGallery: { value: 0 },
      uPointer: { value: new THREE.Vector3(0.5, 0.5, 0) },
    }),
    [photo],
  );

  useEffect(() => {
    if (!matchMedia("(hover: hover)").matches) return;
    const move = (e: PointerEvent) => {
      const p = pointer.current;
      const x = e.clientX / innerWidth;
      const y = 1 - e.clientY / innerHeight;
      p.tpush = Math.min(1, p.tpush + Math.hypot(x - p.tx, y - p.ty) * 7);
      p.tx = x;
      p.ty = y;
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  useFrame((_, rawDelta) => {
    const u = material.current?.uniforms;
    const s = stage.current;
    if (!u || !s) return;
    const dt = Math.min(rawDelta, 0.05);

    const p = pointer.current;
    p.x = damp(p.x, p.tx, 4, dt);
    p.y = damp(p.y, p.ty, 4, dt);
    p.tpush = damp(p.tpush, 0, 1.3, dt);
    p.push = damp(p.push, p.tpush, 3.5, dt);

    const aspect = size.width / size.height;
    const upright = isUpright(size.width, size.height);

    // The photo starts below the header, so hair never runs behind the wordmark.
    // w and h are the parts of the file the screen shows. Past the right edge the
    // backdrop colour simply carries on, so very wide screens need nothing else.
    let w: number, h: number, left: number, top: number;
    if (upright) {
      // Phones show the portrait edge to edge. Tablets show more backdrop, so the
      // whole face stays above the cloth.
      w = Math.max(PORTRAIT, (1.6 * aspect) / FILE_ASPECT);
      h = (w * FILE_ASPECT) / aspect;
      left = 0;
      top = (-56 / size.height) * h;
    } else {
      h = lerp(1, 0.94, s.zoom);
      w = (h * aspect) / FILE_ASPECT;
      left = 0;
      top = (-84 / size.height) * h;
    }

    u.uView.value.set(size.width, size.height);
    u.uImgScale.value.set(w, h);
    u.uImgOffset.value.set(left, 1 - top - h);
    u.uTime.value += dt;
    u.uCover.value = s.cover;
    u.uGallery.value = s.gallery ? 1 : 0;
    if (mesh.current) mesh.current.visible = !s.gallery || s.cover > COVER_GONE + 0.01;
    u.uUpright.value = upright ? 1 : 0;
    u.uPointer.value.set(p.x, p.y, p.push);

    if (!announced.current) {
      announced.current = true;
      onReady();
    }
  });

  return (
    <mesh ref={mesh} frustumCulled={false} renderOrder={1}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        depthTest={false}
        toneMapped={false}
        transparent
        premultipliedAlpha
      />
    </mesh>
  );
}

/** One unit is the height of the screen, so px convert by dividing by it. */
const DISTANCE = 1.7;
const FOV = THREE.MathUtils.radToDeg(2 * Math.atan(0.5 / DISTANCE));

/** The treatments: a ring that opens out around the viewer, in a room of dark satin. */
function Gallery({ stage }: { stage: React.RefObject<Stage> }) {
  const size = useThree((s) => s.size);
  const gl = useThree((s) => s.gl);
  const upright = isUpright(size.width, size.height);
  const maps = useLoader(
    THREE.TextureLoader,
    treatments.map((t) => `${t.image}${upright ? "-tall" : ""}.webp`),
  );
  const all = useRef<THREE.Group>(null);
  const group = useRef<THREE.Group>(null);
  const motion = useRef({ last: 0, speed: 0, tilt: 0, x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, push: 0, tpush: 0 });

  // Textures and shaders are made ready early, and drawn once behind the opaque
  // photograph, so the reveal never waits for them.
  const camera = useThree((s) => s.camera);
  const warm = useRef(0);
  useEffect(() => {
    let gone = false;
    for (const map of maps) gl.initTexture(map);
    if (all.current) {
      gl.compileAsync(all.current, camera).then(() => {
        if (!gone) warm.current = 2;
      });
    }
    return () => {
      gone = true;
    };
  }, [maps, gl, camera]);

  useEffect(() => {
    if (!matchMedia("(hover: hover)").matches) return;
    const move = (e: PointerEvent) => {
      const m = motion.current;
      const x = e.clientX / innerWidth;
      const y = e.clientY / innerHeight;
      m.tpush = Math.min(1, m.tpush + Math.hypot(x - m.tx, y - m.ty) * 8);
      m.tx = x;
      m.ty = y;
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  const room = useMemo(
    () => ({
      uView: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uTurn: { value: 0 },
    }),
    [],
  );
  const uniforms = useMemo(
    () =>
      maps.map((map) => ({
        uMap: { value: map },
        uAway: { value: 0 },
        uStep: { value: 1 },
        uCrop: { value: 1 },
        uRadius: { value: 1 },
        uRingRadius: { value: 1 },
        uRing: { value: 1 },
        uBack: { value: 0 },
        uTilt: { value: 0 },
        uSize: { value: new THREE.Vector2(1, 1) },
        uSpeed: { value: 0 },
        uTime: { value: 0 },
        uTouch: { value: new THREE.Vector3(0.5, 0.5, 0) },
      })),
    [maps],
  );

  useFrame((_, rawDelta) => {
    const s = stage.current;
    const g = group.current;
    if (!s || !g || !all.current) return;
    const warming = warm.current > 0;
    if (warming) warm.current--;
    all.current.visible = s.gallery || warming;
    if (!all.current.visible) return;
    const dt = Math.max(0.001, Math.min(rawDelta, 0.05));
    const m = motion.current;
    m.speed = damp(m.speed, (s.turn - m.last) / dt, 6, dt);
    m.last = s.turn;
    m.x = damp(m.x, m.tx, 5, dt);
    m.y = damp(m.y, m.ty, 5, dt);
    m.tpush = damp(m.tpush, 0, 1.4, dt);
    m.push = damp(m.push, m.tpush, 4, dt);
    m.tilt = damp(m.tilt, m.tx - 0.5, 3, dt);

    const frame = pictureFrame(size.width, size.height);
    const w = frame.w / size.height;
    const h = frame.h / size.height;
    const n = treatments.length;
    const gap = frame.upright ? 0.02 : 0.035;
    const radius = frame.upright ? 1.1 : Math.max(1.9, (size.width / size.height) * 1.05);
    g.position.y = lerp(0.5 - frame.y / size.height, frame.upright ? 0.02 : -0.2, s.ring);
    // The closed ring leans towards the viewer, so its far side shows over the near one.
    g.rotation.x = s.ring * 0.36;
    g.rotation.z = s.ring * -0.07;

    const wall = all.current.children[0] as THREE.Mesh;
    const r = (wall.material as THREE.ShaderMaterial).uniforms;
    r.uView.value.set(size.width, size.height);
    r.uTime.value += dt;
    r.uTurn.value = s.turn;

    g.children.forEach((child, i) => {
      // The pictures go round, so there is always a neighbour on both sides.
      const away = THREE.MathUtils.euclideanModulo(i - s.turn + n / 2, n) - n / 2;
      child.renderOrder = Math.cos((away / n) * Math.PI * 2) * 0.4;
      const u = ((child as THREE.Mesh).material as THREE.ShaderMaterial).uniforms;
      u.uAway.value = away;
      u.uStep.value = (w + gap) / radius;
      u.uCrop.value = frame.upright ? frame.w / frame.h / 0.8 : 1;
      u.uRadius.value = radius;
      u.uRingRadius.value = (n * (w + gap)) / (Math.PI * 2);
      u.uRing.value = s.ring;
      u.uBack.value = frame.upright ? 0 : 0.2;
      u.uTilt.value = m.tilt * 0.035;
      u.uSize.value.set(w, h);
      u.uSpeed.value = m.speed;
      u.uTime.value += dt;
      u.uTouch.value.set(
        ((m.x - 0.5) * size.width) / frame.w + 0.5,
        (frame.y - m.y * size.height) / frame.h + 0.5,
        Math.abs(away) < 0.5 ? m.push * (1 - s.ring) : 0,
      );
    });
  });

  return (
    <group ref={all} visible={false}>
      <mesh frustumCulled={false} renderOrder={-1}>
        <planeGeometry args={[2, 2]} />
        <shaderMaterial
          uniforms={room}
          vertexShader={vertexShader}
          fragmentShader={roomFragment}
          depthTest={false}
          depthWrite={false}
          transparent
          toneMapped={false}
        />
      </mesh>
      <group ref={group}>
        {uniforms.map((u, i) => (
          <mesh key={treatments[i].href} frustumCulled={false}>
            <planeGeometry args={[1, 1, 48, 8]} />
            <shaderMaterial
              uniforms={u}
              vertexShader={galleryVertex}
              fragmentShader={galleryFragment}
              side={THREE.DoubleSide}
              toneMapped={false}
              transparent
              premultipliedAlpha
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function SilkCanvas({ stage, active, onReady }: Props) {
  const small = window.innerWidth < 768;
  const [opened, setOpened] = useState(false);
  return (
    <Canvas
      flat
      linear
      camera={{ fov: FOV, position: [0, 0, DISTANCE], near: 0.05, far: 10 }}
      dpr={[1, small ? 1.75 : 1.5]}
      frameloop={active ? "always" : "never"}
      gl={{ antialias: !small, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Silk
        stage={stage}
        onReady={() => {
          onReady();
          setOpened(true);
        }}
        src={small ? "/images/hero-portrait-small.webp" : "/images/hero-portrait-mid.webp"}
      />
      {opened && (
        <Suspense fallback={null}>
          <Gallery stage={stage} />
        </Suspense>
      )}
    </Canvas>
  );
}
