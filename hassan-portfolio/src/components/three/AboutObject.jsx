'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Torus, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

/**
 * FilmReel – geometric film reel assembled from torus + cylinder
 */
function FilmReel() {
  const group = useRef();

  useFrame(({ clock }) => {
    if (group.current) {
      group.current.rotation.y = clock.getElapsedTime() * 0.8;
      group.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.4) * 0.2;
    }
  });

  // Spokes
  const spokeAngles = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2);

  return (
    <group ref={group}>
      {/* Outer rim */}
      <mesh>
        <torusGeometry args={[1.2, 0.1, 16, 64]} />
        <meshStandardMaterial
          color="#1a1a2e"
          metalness={0.95}
          roughness={0.05}
          emissive="#8B5CF6"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Inner hub */}
      <mesh>
        <cylinderGeometry args={[0.25, 0.25, 0.22, 32]} />
        <meshStandardMaterial
          color="#0a0a14"
          metalness={1}
          roughness={0}
          emissive="#06B6D4"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Spokes */}
      {spokeAngles.map((angle, i) => (
        <mesh
          key={i}
          position={[Math.cos(angle) * 0.7, Math.sin(angle) * 0.7, 0]}
          rotation={[0, 0, angle]}
        >
          <boxGeometry args={[0.9, 0.06, 0.12]} />
          <meshStandardMaterial
            color="#1e1e3f"
            metalness={0.9}
            roughness={0.1}
            emissive="#8B5CF6"
            emissiveIntensity={0.2}
          />
        </mesh>
      ))}

      {/* Film holes (around the rim) */}
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return (
          <mesh key={`hole-${i}`} position={[Math.cos(a) * 1.2, Math.sin(a) * 1.2, 0.12]}>
            <cylinderGeometry args={[0.06, 0.06, 0.1, 12]} />
            <meshBasicMaterial color="#000" />
          </mesh>
        );
      })}

      {/* Glow disc */}
      <mesh rotation={[0, 0, 0]}>
        <ringGeometry args={[0.95, 1.0, 64]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.3} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export default function AboutObject() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[3, 3, 3]}   color="#8B5CF6" intensity={4} />
      <pointLight position={[-3, -3, 3]} color="#06B6D4" intensity={3} />

      <Float speed={2} rotationIntensity={0.4} floatIntensity={1}>
        <FilmReel />
      </Float>
    </Canvas>
  );
}
