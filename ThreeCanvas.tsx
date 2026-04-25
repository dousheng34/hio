"use client";

import { useRef, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, Float, Environment } from "@react-three/drei";
import * as THREE from "three";

function AnimatedSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.08;
    meshRef.current.rotation.y = t * 0.12;
    meshRef.current.scale.setScalar(hovered ? 1.08 : 1);
  });

  return (
    <Float speed={1.6} rotationIntensity={0.4} floatIntensity={0.8}>
      <Sphere
        ref={meshRef}
        args={[1, 128, 128]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <MeshDistortMaterial
          color="#1a3fff"
          attach="material"
          distort={hovered ? 0.5 : 0.35}
          speed={hovered ? 3 : 1.5}
          roughness={0.1}
          metalness={0.8}
          envMapIntensity={1.5}
        />
      </Sphere>
    </Float>
  );
}

function SmallOrb({ position }: { position: [number, number, number] }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.getElapsedTime();
    ref.current.position.y = position[1] + Math.sin(t * 0.8 + position[0]) * 0.3;
  });
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.15, 32, 32]} />
      <meshStandardMaterial
        color="#a855f7"
        emissive="#a855f7"
        emissiveIntensity={0.8}
        roughness={0.2}
        metalness={0.9}
      />
    </mesh>
  );
}

export default function ThreeCanvas() {
  return (
    <div className="fixed top-0 right-0 w-[50vw] h-screen pointer-events-none z-[5] opacity-60">
      <Canvas
        camera={{ position: [0, 0, 3.5], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.2} />
          <pointLight position={[5, 5, 5]} intensity={2} color="#3b6eff" />
          <pointLight position={[-5, -3, 2]} intensity={1.5} color="#a855f7" />
          <spotLight
            position={[0, 10, 0]}
            intensity={1}
            color="#60a5fa"
            angle={0.3}
            penumbra={1}
            castShadow
          />
          <AnimatedSphere />
          <SmallOrb position={[ 2.2,  0.5, 0]} />
          <SmallOrb position={[-2.0, -0.8, 0]} />
          <SmallOrb position={[ 1.6, -1.4, 0.5]} />
          <Environment preset="night" />
        </Suspense>
      </Canvas>
    </div>
  );
}
