"use client";

import { useRef, useState, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { Rotate3d, Sparkles } from "lucide-react";

type ZMeshProps = {
  rotationOffset: { x: number; y: number };
  isDragging: boolean;
};

function ZMesh({ rotationOffset, isDragging }: ZMeshProps) {
  const meshRef = useRef<THREE.Group>(null);
  const currentRot = useRef({ x: 0.15, y: -0.35 });

  // Stylized 3D letter Z geometry modeled directly after the ZAIRADIX logo emblem
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();

    // Coordinates for stylized angular 3D Z emblem
    shape.moveTo(-1.6, 1.6);
    shape.lineTo(1.6, 1.6);
    shape.lineTo(1.6, 1.0);
    shape.lineTo(-0.4, -1.0);
    shape.lineTo(1.6, -1.0);
    shape.lineTo(1.6, -1.6);
    shape.lineTo(-1.6, -1.6);
    shape.lineTo(-1.6, -1.0);
    shape.lineTo(0.4, 1.0);
    shape.lineTo(-1.6, 1.0);
    shape.closePath();

    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: 0.45,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 2,
      bevelSize: 0.09,
      bevelThickness: 0.09,
      curveSegments: 32,
    };

    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center();
    return geo;
  }, []);

  // Polished metallic gold material
  const goldMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#dfb76c"),
      metalness: 0.95,
      roughness: 0.15,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
      emissive: new THREE.Color("#44300a"),
      emissiveIntensity: 0.2,
    });
  }, []);

  // Bevel edge highlight trim material
  const bevelMaterial = useMemo(() => {
    return new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#f3e5ab"),
      metalness: 0.98,
      roughness: 0.08,
      clearcoat: 1.0,
      emissive: new THREE.Color("#d4af37"),
      emissiveIntensity: 0.25,
    });
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    if (!isDragging) {
      // Idle rotation around Y axis
      currentRot.current.y += delta * 0.35;
      currentRot.current.x = Math.sin(state.clock.elapsedTime * 0.9) * 0.12 + 0.15;
    }

    // Apply interactive drag rotation offset
    const targetX = currentRot.current.x + rotationOffset.x;
    const targetY = currentRot.current.y + rotationOffset.y;

    meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, targetX, 0.12);
    meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetY, 0.12);
  });

  return (
    <group ref={meshRef}>
      {/* Main Extruded 3D Z Body */}
      <mesh geometry={geometry} material={goldMaterial} castShadow receiveShadow />

      {/* Front Face Metallic Accent Ring */}
      <mesh geometry={geometry} scale={[0.98, 0.98, 1.02]} material={bevelMaterial} />
    </group>
  );
}

export default function InteractiveZSymbol({ className }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [rotationOffset, setRotationOffset] = useState({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
    if (e.currentTarget.setPointerCapture) {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const deltaX = (e.clientX - dragStart.x) * 0.01;
    const deltaY = (e.clientY - dragStart.y) * 0.01;

    setRotationOffset((prev) => ({
      x: prev.x + deltaY,
      y: prev.y + deltaX,
    }));

    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className={`group relative w-full aspect-square max-w-[340px] cursor-grab active:cursor-grabbing select-none border border-[color-mix(in_srgb,var(--primary)_35%,var(--border))] bg-[color-mix(in_srgb,var(--background)_85%,transparent)] p-4 backdrop-blur-[16px] transition-all duration-300 hover:border-primary/70 hover:shadow-[0_0_35px_rgba(212,175,55,0.18)] ${className ?? ""}`}
    >
      {/* Metallic Corner Ticks */}
      <div className="pointer-events-none absolute -left-px -top-px size-3 border-l-2 border-t-2 border-primary" />
      <div className="pointer-events-none absolute -right-px -top-px size-3 border-r-2 border-t-2 border-primary" />
      <div className="pointer-events-none absolute -bottom-px -left-px size-3 border-b-2 border-l-2 border-primary" />
      <div className="pointer-events-none absolute -bottom-px -right-px size-3 border-b-2 border-r-2 border-primary" />

      <div className="relative flex h-full flex-col justify-between overflow-hidden border border-border/80 bg-[color-mix(in_srgb,var(--background)_92%,transparent)] p-4">
        {/* Header Tag */}
        <div className="flex items-center justify-between text-[length:var(--text-label)] font-mono text-muted-foreground uppercase tracking-[0.15em]">
          <span className="flex items-center gap-1.5 text-primary font-medium">
            <Sparkles className="size-3.5" /> 3D EMBLEM
          </span>
          <span className="flex items-center gap-1 text-[11px] text-primary/80 transition-opacity group-hover:opacity-100">
            <Rotate3d className="size-3 animate-pulse" /> DRAG TO ROTATE
          </span>
        </div>

        {/* 3D Canvas */}
        <div className="relative my-auto aspect-square w-full">
          <Canvas
            camera={{ position: [0, 0, 4.8], fov: 45 }}
            gl={{ antialias: true, alpha: true }}
            onCreated={({ gl }) => {
              gl.toneMapping = THREE.ACESFilmicToneMapping;
              gl.toneMappingExposure = 1.25;
            }}
          >
            <ambientLight intensity={0.9} />
            <directionalLight position={[5, 6, 5]} intensity={3.5} color="#fff4d0" />
            <directionalLight position={[-5, -4, -3]} intensity={1.2} color="#0b1329" />
            <pointLight position={[0, 3, 2]} intensity={2.8} color="#d4af37" />
            <spotLight position={[0, 7, 5]} angle={0.6} penumbra={1} intensity={2.5} color="#ffd700" />
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
              <ZMesh rotationOffset={rotationOffset} isDragging={isDragging} />
            </Float>
            <ContactShadows position={[0, -1.75, 0]} opacity={0.65} scale={4.8} blur={1.6} far={3} color="#000" />
            <Environment preset="city" />
          </Canvas>
        </div>

        {/* Tagline Footer */}
        <div className="relative border-t border-border/80 pt-3 text-center">
          <p className="font-mono text-[length:var(--text-label)] tracking-[0.2em] text-muted-foreground uppercase font-medium">
            PEOPLE. PROCESSES. PROGRESS.
          </p>
        </div>
      </div>
    </div>
  );
}
