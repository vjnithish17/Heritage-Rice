import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';

function createSoftGlowTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 244, 214, 1)');
  grad.addColorStop(0.35, 'rgba(214, 168, 75, 0.65)');
  grad.addColorStop(1, 'rgba(214, 168, 75, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function createMistTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(247, 242, 231, 0.28)');
  grad.addColorStop(0.55, 'rgba(247, 242, 231, 0.1)');
  grad.addColorStop(1, 'rgba(247, 242, 231, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function MorningDustMotes({ pointerRef }) {
  const pointsRef = useRef(null);
  const count = 130;

  const { positions, seeds } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const rnd = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 18;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
      rnd[i * 3] = Math.random() * Math.PI * 2;
      rnd[i * 3 + 1] = 0.22 + Math.random() * 0.45;
      rnd[i * 3 + 2] = 0.15 + Math.random() * 0.35;
    }
    return { positions: pos, seeds: rnd };
  }, []);

  const glowTexture = useMemo(() => createSoftGlowTexture(), []);

  useEffect(() => () => glowTexture.dispose(), [glowTexture]);

  useFrame(({ clock }, delta) => {
    const pts = pointsRef.current;
    if (!pts) return;
    const t = clock.getElapsedTime();
    const attr = pts.geometry.attributes.position;
    const arr = attr.array;

    for (let i = 0; i < count; i++) {
      const phase = seeds[i * 3];
      const speedY = seeds[i * 3 + 1];
      const sway = seeds[i * 3 + 2];

      arr[i * 3 + 1] += delta * speedY * 0.35;
      arr[i * 3] += Math.sin(t * 0.45 + phase) * delta * sway * 0.45;

      if (arr[i * 3 + 1] > 5.2) {
        arr[i * 3 + 1] = -5.2;
        arr[i * 3] = (Math.random() - 0.5) * 18;
      }
    }
    attr.needsUpdate = true;

    pts.position.x = THREE.MathUtils.lerp(pts.position.x, pointerRef.current.x * 0.45, 0.04);
    pts.position.y = THREE.MathUtils.lerp(pts.position.y, pointerRef.current.y * 0.25, 0.04);
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        map={glowTexture}
        size={0.28}
        transparent
        opacity={0.78}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function DriftingVillageMist() {
  const groupRef = useRef(null);
  const mistTexture = useMemo(() => createMistTexture(), []);

  useEffect(() => () => mistTexture.dispose(), [mistTexture]);

  const clouds = useMemo(
    () => [
      { pos: [-5.5, -1.6, -2], scale: [9, 3.6, 1], speed: 0.16, offset: 0 },
      { pos: [1.5, -1.2, -2.5], scale: [11, 4.2, 1], speed: 0.11, offset: 2.1 },
      { pos: [6.2, -1.8, -1.8], scale: [8.5, 3.4, 1], speed: 0.14, offset: 4.3 },
    ],
    []
  );

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((child, idx) => {
      const cfg = clouds[idx];
      child.position.x = cfg.pos[0] + Math.sin(t * cfg.speed + cfg.offset) * 1.4;
      child.position.y = cfg.pos[1] + Math.cos(t * cfg.speed * 0.7 + cfg.offset) * 0.18;
    });
  });

  return (
    <group ref={groupRef}>
      {clouds.map((c, idx) => (
        <mesh key={idx} position={c.pos} scale={c.scale}>
          <planeGeometry args={[1, 1]} />
          <meshBasicMaterial
            map={mistTexture}
            transparent
            opacity={0.55}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

function SwayingPaddySilhouettes({ pointerRef }) {
  const groupRef = useRef(null);

  const stalks = useMemo(() => {
    const items = [];
    for (let i = 0; i < 16; i++) {
      const isLeft = i < 8;
      const sideIdx = isLeft ? i : i - 8;
      const xBase = isLeft ? -6.8 + sideIdx * 0.42 : 3.8 + sideIdx * 0.42;
      const height = 2.0 + (sideIdx % 3) * 0.48;
      items.push({
        x: xBase,
        y: -4.1,
        z: 0.4 + (sideIdx % 2) * 0.3,
        height,
        phase: i * 0.55,
        lean: isLeft ? 0.12 : -0.1,
      });
    }
    return items;
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.children.forEach((stalk, idx) => {
      const cfg = stalks[idx];
      const breeze = Math.sin(t * 1.15 + cfg.phase) * 0.08 + Math.sin(t * 2.1 + cfg.phase) * 0.02;
      stalk.rotation.z = cfg.lean + breeze + pointerRef.current.x * 0.04;
    });
  });

  return (
    <group ref={groupRef}>
      {stalks.map((s, idx) => (
        <group key={idx} position={[s.x, s.y, s.z]}>
          <mesh position={[0, s.height * 0.5, 0]}>
            <cylinderGeometry args={[0.012, 0.025, s.height, 6]} />
            <meshBasicMaterial color="#183D2B" transparent opacity={0.48} />
          </mesh>
          <mesh position={[0.05, s.height * 0.98, 0]} rotation={[0, 0, -0.35]}>
            <capsuleGeometry args={[0.038, 0.34, 4, 8]} />
            <meshBasicMaterial color="#D6A84B" transparent opacity={0.55} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export default function PaddyAtmosphereCanvas({ pointerRef }) {
  const prefersReduced = useReducedMotionPref();
  const webglSupported = useWebGLSupport();

  if (prefersReduced || !webglSupported) {
    return <div className="hero-fallback-atmosphere" aria-hidden="true" />;
  }

  return (
    <div className="hero-three-layer" aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 7.5], fov: 46 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      >
        <DriftingVillageMist />
        <MorningDustMotes pointerRef={pointerRef} />
        <SwayingPaddySilhouettes pointerRef={pointerRef} />
      </Canvas>
    </div>
  );
}

