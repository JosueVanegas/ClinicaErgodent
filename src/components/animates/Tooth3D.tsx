"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { Environment, Preload, useGLTF } from "@react-three/drei";
import * as THREE from "three";

useGLTF.preload("/models/tooth.glb");

const ToothMesh = () => {
  const gltf = useGLTF("/models/tooth.glb");
  const ref = useRef<THREE.Group | null>(null);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.5;
  });

  return <primitive ref={ref} object={gltf.scene} />;
};

const ToothModel = () => {
  return (
    <div style={{ width: "100%", height: "450px" }}>
      <Canvas camera={{ position: [0, 4, 6], fov: 40 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 4, 3]} intensity={1.2} castShadow />
        <directionalLight position={[-3, 2, -2]} intensity={0.5} />

        <Suspense fallback={null}>
          <ToothMesh />
          <Environment preset="studio" background={false} />
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ToothModel;
