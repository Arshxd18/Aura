"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

function RotatingCrystal(props: any) {
  const ref = useRef<any>();
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.4;
      ref.current.rotation.x += delta * 0.06;
    }
  });

  return (
    <mesh ref={ref} position={[0, -0.2, 0]} scale={props.scale ?? 1}>
      <octahedronGeometry args={[1.2, 0]} />
      <meshStandardMaterial
        color={props.color ?? "#ff6b35"}
        roughness={0.2}
        metalness={0.5}
        emissive={props.color ? props.color : "#1f1f1f"}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

export const ThreeHero: React.FC<{ className?: string }> = ({ className = "w-full h-80 sm:h-96 lg:h-[420px]" }) => {
  return (
    <div className={className} aria-hidden>
      <Canvas camera={{ position: [0, 0, 5], fov: 35 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />
        <RotatingCrystal />
      </Canvas>
    </div>
  );
};

export default ThreeHero;
