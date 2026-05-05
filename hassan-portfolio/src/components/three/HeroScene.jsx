'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Torus, Box, Icosahedron, MeshDistortMaterial, Float, Ring } from '@react-three/drei';
import * as THREE from 'three';

/**
 * AbstractCamera – a stylised camera body built from Box primitives
 */
function AbstractCamera({ mouse }) {
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.3 + mouse.current[0] * 0.2;
    groupRef.current.rotation.x = Math.sin(t * 0.2) * 0.15 + mouse.current[1] * -0.15;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Camera body */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.2, 1.4, 1.0]} />
        <meshStandardMaterial
          color="#0a0a14"
          metalness={0.9}
          roughness={0.1}
          emissive="#8B5CF6"
          emissiveIntensity={0.08}
        />
      </mesh>

      {/* Lens barrel */}
      <mesh position={[0, 0, 0.6]}>
        <cylinderGeometry args={[0.45, 0.5, 0.7, 32]} />
        <meshStandardMaterial
          color="#111"
          metalness={1}
          roughness={0.05}
          emissive="#06B6D4"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* Lens glass */}
      <mesh position={[0, 0, 1.0]}>
        <circleGeometry args={[0.38, 48]} />
        <meshStandardMaterial
          color="#06B6D4"
          metalness={0.8}
          roughness={0}
          transparent
          opacity={0.7}
          emissive="#06B6D4"
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* Viewfinder bump */}
      <mesh position={[0.55, 0.55, 0]}>
        <boxGeometry args={[0.4, 0.3, 0.9]} />
        <meshStandardMaterial color="#0d0d1a" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Hot-shoe rail */}
      <mesh position={[0, 0.73, 0]}>
        <boxGeometry args={[0.6, 0.08, 0.8]} />
        <meshStandardMaterial color="#8B5CF6" metalness={1} roughness={0} emissive="#8B5CF6" emissiveIntensity={0.4} />
      </mesh>
    </group>
  );
}

/**
 * Orbiting rings that circle the camera
 */
function OrbitRings() {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (ring1.current) ring1.current.rotation.z = t * 0.5;
    if (ring2.current) { ring2.current.rotation.x = t * 0.3; ring2.current.rotation.y = t * 0.2; }
    if (ring3.current) ring3.current.rotation.y = t * -0.4;
  });

  return (
    <>
      <mesh ref={ring1}>
        <torusGeometry args={[2.8, 0.015, 8, 100]} />
        <meshBasicMaterial color="#8B5CF6" transparent opacity={0.5} />
      </mesh>
      <mesh ref={ring2} rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.4, 0.01, 8, 100]} />
        <meshBasicMaterial color="#06B6D4" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring3} rotation={[Math.PI / 5, Math.PI / 4, 0]}>
        <torusGeometry args={[3.0, 0.012, 8, 100]} />
        <meshBasicMaterial color="#3B82F6" transparent opacity={0.35} />
      </mesh>
    </>
  );
}

/**
 * Floating icosphere with distortion
 */
function FloatingOrb({ position, color, speed = 1 }) {
  const meshRef = useRef();
  useFrame(({ clock }) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = clock.getElapsedTime() * speed * 0.4;
      meshRef.current.rotation.y = clock.getElapsedTime() * speed * 0.3;
    }
  });
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.8}>
      <mesh ref={meshRef} position={position}>
        <icosahedronGeometry args={[0.3, 1]} />
        <meshStandardMaterial
          color={color}
          wireframe
          emissive={color}
          emissiveIntensity={0.6}
        />
      </mesh>
    </Float>
  );
}

/**
 * Scene root – handles mouse-following
 */
function Scene() {
  const mouse = useRef([0, 0]);
  const { size } = useThree();

  // Track pointer
  useFrame(({ pointer }) => {
    mouse.current = [pointer.x, pointer.y];
  });

  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]}   color="#8B5CF6" intensity={3} />
      <pointLight position={[-5, -5, 5]} color="#06B6D4" intensity={2} />
      <pointLight position={[0, 0, 8]}   color="#3B82F6" intensity={1} />

      {/* Main camera model */}
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
        <AbstractCamera mouse={mouse} />
      </Float>

      {/* Orbiting rings */}
      <OrbitRings />

      {/* Scattered floating orbs */}
      <FloatingOrb position={[-3.5, 2, -2]}  color="#8B5CF6" speed={0.8} />
      <FloatingOrb position={[3.8, -1.5, -1]} color="#06B6D4" speed={1.2} />
      <FloatingOrb position={[-2, -2.5, 0]}  color="#3B82F6" speed={0.6} />
      <FloatingOrb position={[2.5, 2.8, -3]} color="#EC4899" speed={1.0} />
    </>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping }}
    >
      <Scene />
    </Canvas>
  );
}
