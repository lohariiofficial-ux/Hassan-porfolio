'use client';

import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, MeshReflectorMaterial } from '@react-three/drei';
import * as THREE from 'three';

const PANEL_DATA = [
  { pos: [-3.5,  1.0, -2], rot: [0,  0.4, 0],  label: 'Color Grade',  color: '#8B5CF6' },
  { pos: [ 0.0,  0.5, -1], rot: [0,  0.0, 0],  label: 'Motion FX',    color: '#06B6D4' },
  { pos: [ 3.5,  1.0, -2], rot: [0, -0.4, 0],  label: 'Edit Suite',   color: '#3B82F6' },
  { pos: [-2.0, -1.5, -3], rot: [0,  0.3, 0],  label: 'Audio Mix',    color: '#EC4899' },
  { pos: [ 2.0, -1.5, -3], rot: [0, -0.3, 0],  label: 'VFX',          color: '#F59E0B' },
];

/**
 * Single glowing panel with a label
 */
function GlowPanel({ position, rotation, label, color, index }) {
  const meshRef = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.material.emissiveIntensity = hovered
        ? 0.5 + Math.sin(clock.getElapsedTime() * 3) * 0.1
        : 0.15 + Math.sin(clock.getElapsedTime() + index) * 0.05;
    }
  });

  return (
    <Float speed={0.8 + index * 0.15} floatIntensity={0.4} rotationIntensity={0.1}>
      <group position={position} rotation={rotation}>
        {/* Panel */}
        <mesh
          ref={meshRef}
          onPointerEnter={() => setHovered(true)}
          onPointerLeave={() => setHovered(false)}
        >
          <planeGeometry args={[1.8, 1.1]} />
          <meshStandardMaterial
            color="#0a0a18"
            emissive={color}
            emissiveIntensity={0.15}
            transparent
            opacity={0.85}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>

        {/* Border glow */}
        <mesh position={[0, 0, -0.001]}>
          <planeGeometry args={[1.84, 1.14]} />
          <meshBasicMaterial color={color} transparent opacity={hovered ? 0.4 : 0.15} />
        </mesh>

        {/* Scan lines texture */}
        {Array.from({ length: 6 }, (_, i) => (
          <mesh key={i} position={[0, -0.4 + i * 0.16, 0.001]}>
            <planeGeometry args={[1.6, 0.005]} />
            <meshBasicMaterial color={color} transparent opacity={0.15} />
          </mesh>
        ))}

        {/* Corner accents */}
        {[[-0.84, 0.50], [0.84, 0.50], [-0.84, -0.50], [0.84, -0.50]].map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0.002]}>
            <planeGeometry args={[0.12, 0.012]} />
            <meshBasicMaterial color={color} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

/**
 * Horizontal timeline wire
 */
function TimelineWire() {
  const lineRef = useRef();
  useFrame(({ clock }) => {
    if (lineRef.current) {
      lineRef.current.material.opacity = 0.3 + Math.sin(clock.getElapsedTime() * 1.5) * 0.1;
    }
  });
  const points = useMemo(() => {
    const pts = [];
    for (let x = -6; x <= 6; x += 0.2) pts.push(new THREE.Vector3(x, -0.3, 0));
    return pts;
  }, []);
  const geometry = useMemo(() => new THREE.BufferGeometry().setFromPoints(points), [points]);

  return (
    <line ref={lineRef} geometry={geometry}>
      <lineBasicMaterial color="#8B5CF6" transparent opacity={0.3} linewidth={1} />
    </line>
  );
}

/**
 * Mouse-responsive scene wrapper
 */
function ShowcaseSceneContent() {
  const groupRef = useRef();

  useFrame(({ pointer, clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.15,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * -0.08,
        0.05
      );
    }
  });

  return (
    <group ref={groupRef}>
      {PANEL_DATA.map((p, i) => (
        <GlowPanel key={i} index={i} {...p} />
      ))}
      <TimelineWire />

      {/* Ambient floating particles */}
      {Array.from({ length: 40 }, (_, i) => (
        <mesh
          key={`p-${i}`}
          position={[
            (Math.random() - 0.5) * 12,
            (Math.random() - 0.5) * 6,
            (Math.random() - 0.5) * 5 - 3,
          ]}
        >
          <sphereGeometry args={[0.02, 4, 4]} />
          <meshBasicMaterial
            color={['#8B5CF6', '#06B6D4', '#3B82F6'][i % 3]}
            transparent
            opacity={0.6}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function ShowcaseScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 55 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 5, 5]}  color="#8B5CF6" intensity={4} />
      <pointLight position={[0, -5, 5]} color="#06B6D4" intensity={3} />

      <ShowcaseSceneContent />
    </Canvas>
  );
}
