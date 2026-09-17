"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { Center, Environment, Lightformer, useGLTF } from "@react-three/drei";
import * as THREE from "three";

useGLTF.preload("/models/tooth.glb");

const ToothMesh = () => {
  const gltf = useGLTF("/models/tooth.glb");
  const ref = useRef<THREE.Group | null>(null);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.5;
  });

  return (
    <Center>
      <primitive ref={ref} object={gltf.scene} />
    </Center>
  );
};

const ToothCanvas = () => {
  return (
    <div style={{ width: "100%", height: "450px" }}>
      <Canvas camera={{ position: [0, 3, 6.5], fov: 40 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 4, 3]} intensity={1} />
        <directionalLight position={[-3, 2, -2]} intensity={0.4} />

        <Suspense fallback={null}>
          <ToothMesh />
          {/* Entorno de estudio generado en la propia escena: da brillo/reflejos
              sin depender de descargar un HDR externo (esa descarga era el
              motivo de que el diente tardara/fallara antes) */}
          <Environment resolution={256}>
            <Lightformer
              intensity={2.5}
              color="white"
              position={[0, 5, 0]}
              rotation={[Math.PI / 2, 0, 0]}
              scale={[10, 10, 1]}
            />
            <Lightformer
              intensity={1.5}
              color="white"
              position={[5, 1, 2]}
              rotation={[0, -Math.PI / 2, 0]}
              scale={[10, 5, 1]}
            />
            <Lightformer
              intensity={1.5}
              color="white"
              position={[-5, 1, 2]}
              rotation={[0, Math.PI / 2, 0]}
              scale={[10, 5, 1]}
            />
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ToothCanvas;
