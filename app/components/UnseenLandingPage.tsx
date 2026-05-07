"use client";

import { useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  MeshReflectorMaterial,
  Environment,
  Sphere,
  Float,
} from "@react-three/drei";
import { Geometry, Base, Subtraction } from "@react-three/csg";
import { EffectComposer, Noise } from "@react-three/postprocessing";
import * as THREE from "three";

// --- Architectural Elements using CSG ---
const Architecture = () => {
  const archMaterial = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#fdfbf7",
        roughness: 0.9,
      }),
    []
  );

  return (
    <group>
      {/* Back Wall with Carved Arches */}
      <mesh position={[0, 4.5, -6]} castShadow receiveShadow>
        <Geometry>
          {/* The Wall Base */}
          <Base>
            <boxGeometry args={[30, 10, 1.5]} />
          </Base>
          
          {/* Carving Arch 1 (Left) */}
          <Subtraction position={[-7, -1, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[4, 4, 3, 64]} />
          </Subtraction>
          <Subtraction position={[-7, -5, 0]}>
            <boxGeometry args={[8, 8, 3]} />
          </Subtraction>

          {/* Carving Arch 2 (Right) */}
          <Subtraction position={[7, -1, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[4, 4, 3, 64]} />
          </Subtraction>
          <Subtraction position={[7, -5, 0]}>
            <boxGeometry args={[8, 8, 3]} />
          </Subtraction>
        </Geometry>
        <primitive object={archMaterial} attach="material" />
      </mesh>

      {/* Staircase intersecting the wall */}
      <group position={[0, -0.25, -2]}>
        <mesh position={[0, -0.25, 0]} material={archMaterial} castShadow receiveShadow>
          <boxGeometry args={[12, 0.5, 3]} />
        </mesh>
        <mesh position={[0, 0.25, -1.5]} material={archMaterial} castShadow receiveShadow>
          <boxGeometry args={[12, 0.5, 3]} />
        </mesh>
        <mesh position={[0, 0.75, -3]} material={archMaterial} castShadow receiveShadow>
          <boxGeometry args={[12, 0.5, 3]} />
        </mesh>
      </group>
    </group>
  );
};

// --- Hero Object: Pearlescent Sphere ---
const HeroObject = () => {
  const material = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#ffffff",
        roughness: 0.1,
        metalness: 0.8,
      }),
    []
  );

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <Sphere args={[1.5, 64, 64]} position={[4.5, 1, -1.5]} castShadow>
        <primitive object={material} attach="material" />
      </Sphere>
    </Float>
  );
};

// --- Optimized Water Pool (Reflector) ---
const Water = () => {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]} receiveShadow>
      <planeGeometry args={[100, 100]} />
      <MeshReflectorMaterial
        blur={[400, 100]}
        resolution={1024}
        mixBlur={1}
        mixStrength={15}
        roughness={0.2}
        depthScale={1.2}
        minDepthThreshold={0.4}
        maxDepthThreshold={1.4}
        color="#eaddd7"
        metalness={0.6}
        mirror={1}
      />
    </mesh>
  );
};

// --- Camera Parallax Animation ---
const CameraRig = () => {
  useFrame((state) => {
    const targetX = state.pointer.x * 1.5;
    const targetY = state.pointer.y * 0.4 + 1.8;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.05);
    state.camera.lookAt(0, 1.5, -4);
  });
  return null;
};

// --- Main Exported Component ---
export default function UnseenLandingPage() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#eaddd7]">
      {/* UI Overlay: Fashion Store Branding */}
      <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-8 md:p-12 lg:p-16">
        <header className="flex justify-between items-start pointer-events-auto text-[#2a2624]">
          <div className="text-2xl font-semibold tracking-[0.25em] uppercase">SHAYAN</div>
          <nav className="hidden md:flex gap-12 lg:gap-20 text-[10px] font-bold uppercase tracking-[0.4em] opacity-50">
            <a href="#" className="hover:opacity-100 transition-opacity">Shop</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Collections</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Archive</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Contact</a>
          </nav>
        </header>

        <main className="flex flex-col items-center justify-center flex-grow mb-12">
          <h1 className="text-center select-none">
            <span className="block text-5xl md:text-8xl lg:text-9xl font-serif italic text-[#2a2624] leading-[1.1] mb-2 opacity-90">
              Creating the
            </span>
            <span className="block text-4xl md:text-7xl lg:text-8xl font-sans font-extralight uppercase tracking-[0.3em] text-[#2a2624] leading-none opacity-80">
              unexpected
            </span>
          </h1>
          <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.5em] text-[#2a2624] opacity-40">
            The AW26 Collection
          </p>
        </main>

        <footer className="flex justify-between items-end pointer-events-auto">
          <div className="flex flex-col gap-6">
            <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#2a2624] opacity-40">
              Sustainable Luxury
            </div>
            <button className="px-12 py-5 rounded-full border border-[#2a2624]/10 text-[#2a2624] hover:bg-[#2a2624] hover:text-white transition-all duration-700 text-[10px] font-bold uppercase tracking-[0.4em] cursor-pointer">
              Explore Capsule
            </button>
          </div>
          <div className="hidden md:flex flex-col items-end gap-8">
            <div className="flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-[#2a2624] opacity-40">
              <span>Instagram</span>
              <span>Vogue</span>
            </div>
            <div className="w-[1px] h-16 bg-[#2a2624]/10"></div>
          </div>
        </footer>
      </div>

      {/* WebGL Canvas */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [0, 2, 10], fov: 35 }}
          dpr={[1, 1.5]}
          frameloop="always"
          shadows
        >
          <color attach="background" args={["#eaddd7"]} />
          <fog attach="fog" args={["#eaddd7", 8, 22]} />
          
          <ambientLight intensity={0.4} />
          <directionalLight 
            position={[10, 10, 5]} 
            intensity={1.5} 
            castShadow 
            shadow-mapSize={[1024, 1024]}
          />
          <Environment preset="city" blur={0.8} />

          <CameraRig />
          <Architecture />
          <HeroObject />
          <Water />

          <EffectComposer multisampling={4}>
            <Noise opacity={0.03} />
          </EffectComposer>
        </Canvas>
      </div>
    </div>
  );
}
