'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * ParticleField – 2000 point particles that drift slowly through space.
 * Uses a single BufferGeometry for performance.
 */
function ParticleField({ count = 2000 }) {
  const meshRef = useRef();

  // Generate random positions once
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (Math.random() - 0.5) * 40;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 40;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    return arr;
  }, [count]);

  // Random sizes
  const sizes = useMemo(() => {
    const arr = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      arr[i] = Math.random() * 2 + 0.5;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = clock.getElapsedTime() * 0.02;
      meshRef.current.rotation.x = clock.getElapsedTime() * 0.01;
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          array={sizes}
          count={count}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#8B5CF6"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Ambient glow orbs – large, semi-transparent icospheres for depth
 */
function GlowOrbs() {
  const orbs = useMemo(() => [
    { pos: [-8, 4, -15],  color: '#8B5CF6', scale: 3 },
    { pos: [10, -5, -20], color: '#3B82F6', scale: 4 },
    { pos: [0,  8, -25],  color: '#06B6D4', scale: 5 },
  ], []);

  return (
    <>
      {orbs.map(({ pos, color, scale }, i) => (
        <mesh key={i} position={pos} scale={scale}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial color={color} transparent opacity={0.03} depthWrite={false} />
        </mesh>
      ))}
    </>
  );
}

export default function ParticleBackground() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 75 }}
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: true }}
    >
      <ParticleField count={1500} />
      <GlowOrbs />
    </Canvas>
  );
}
