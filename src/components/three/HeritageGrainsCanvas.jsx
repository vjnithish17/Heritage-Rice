import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotionPref } from '../../hooks/useReducedMotionPref';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';

function FloatingHeirloomGrains({ pointer }) {
  const groupRef = useRef(null);

  const grains = useMemo(() => {
    const palette = ['#F7F2E7', '#D6A84B', '#A85C3B', '#252B23', '#E9DCC4'];
    return Array.from({ length: 28 }, (_, i) => ({
      position: [
        (Math.sin(i * 1.7) * 3.1),
        (Math.cos(i * 2.3) * 2.2),
        (Math.sin(i * 0.9) * 1.6) - 0.5,
      ],
      rotation: [i * 0.6, i * 0.9, i * 0.4],
      scale: 0.14 + (i % 4) * 0.035,
      color: palette[i % palette.length],
      speed: 0.35 + (i % 5) * 0.1,
      phase: i * 0.7,
    }));
  }, []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointer.current.x * 0.25 + t * 0.06,
      0.04
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointer.current.y * 0.15,
      0.04
    );

    groupRef.current.children.forEach((mesh, idx) => {
      const cfg = grains[idx];
      mesh.position.y = cfg.position[1] + Math.sin(t * cfg.speed + cfg.phase) * 0.22;
      mesh.rotation.x = cfg.rotation[0] + t * 0.18 * cfg.speed;
      mesh.rotation.z = cfg.rotation[2] + Math.sin(t * 0.4 + cfg.phase) * 0.25;
    });
  });

  return (
    <group ref={groupRef}>
      {grains.map((g, idx) => (
        <mesh
          key={idx}
          position={g.position}
          rotation={g.rotation}
          scale={[g.scale * 0.48, g.scale * 1.35, g.scale * 0.48]}
        >
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial
            color={g.color}
            roughness={0.38}
            metalness={0.08}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function HeritageGrainsCanvas({ className = '' }) {
  const prefersReduced = useReducedMotionPref();
  const webglSupported = useWebGLSupport();
  const pointer = useRef({ x: 0, y: 0 });

  if (prefersReduced || !webglSupported) {
    return null;
  }

  return (
    <div
      className={className}
      aria-hidden="true"
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: -(((e.clientY - rect.top) / rect.height - 0.5) * 2),
        };
      }}
    >
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 5.8], fov: 42 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={1.15} color="#F7F2E7" />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#FFE5A8" />
        <directionalLight position={[-4, -3, 2]} intensity={0.7} color="#A85C3B" />
        <FloatingHeirloomGrains pointer={pointer} />
      </Canvas>
    </div>
  );
}

