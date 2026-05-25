"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef, useState, useEffect } from "react";
import { Environment, Preload, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";

useGLTF.preload("/models/tooth.glb");

interface ToothMeshProps {
  onLoad: () => void;
}

const ToothMesh = ({ onLoad }: ToothMeshProps) => {
  const gltf = useGLTF("/models/tooth.glb");
  const ref = useRef<THREE.Group | null>(null);

  useEffect(() => {
    onLoad();
  }, [onLoad]);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.5;
  });

  return <primitive ref={ref} object={gltf.scene} />;
};

const ToothModel = () => {
  const [modelReady, setModelReady] = useState(false);

  return (
    <div style={{ width: "100%", height: "450px", position: "relative" }}>
      <motion.div
        animate={{ opacity: modelReady ? 1 : 0 }}
        transition={{ duration: 0.6 }}
        style={{ position: "absolute", inset: 0 }}
      >
        <Canvas camera={{ position: [0, 4, 6], fov: 40 }}>
          <ambientLight intensity={0.6} />
          <directionalLight position={[2, 4, 3]} intensity={1.2} castShadow />
          <directionalLight position={[-3, 2, -2]} intensity={0.5} />

          <Suspense fallback={null}>
            <ToothMesh onLoad={() => setModelReady(true)} />
            <Environment preset="studio" background={false} />
            <Preload all />
          </Suspense>
        </Canvas>
      </motion.div>
    </div>
  );
};

export default ToothModel;
