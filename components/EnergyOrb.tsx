"use client";

import { Environment, Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type { Mesh } from "three";

function OrbMesh() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.18;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.28;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.55} floatIntensity={1.2}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.9, 24]} />
        <MeshDistortMaterial
          color="#3b82f6"
          emissive="#7c3aed"
          emissiveIntensity={0.45}
          roughness={0.18}
          metalness={0.72}
          distort={0.38}
          speed={1.65}
        />
      </mesh>
      <mesh scale={2.22}>
        <icosahedronGeometry args={[1.9, 3]} />
        <meshBasicMaterial wireframe color="#9ca3ff" transparent opacity={0.14} />
      </mesh>
    </Float>
  );
}

export function EnergyOrb() {
  return (
    <div className="h-full min-h-[420px] w-full">
      <Canvas camera={{ position: [0, 0, 6], fov: 42 }} dpr={[1, 1.6]}>
        <ambientLight intensity={0.65} />
        <pointLight position={[4, 3, 5]} intensity={12} color="#3b82f6" />
        <pointLight position={[-4, -2, 3]} intensity={7} color="#22c55e" />
        <Sparkles count={80} scale={6} size={2.5} speed={0.35} color="#bfdbfe" opacity={0.38} />
        <OrbMesh />
        <Environment preset="night" />
      </Canvas>
    </div>
  );
}
