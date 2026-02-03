"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense, useRef } from "react";
import { Environment, Html, Preload, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import Image from "next/image";
// Modelo 3D con rotación
const CardTooth3D = () => {
  const gltf = useGLTF("/models/tooth.glb"); // tu modelo
 const ref = useRef<THREE.Group | null>(null);


  // Movimiento: rotación suave
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.5; // ajusta la velocidad
    }
  });

  return <primitive ref={ref} object={gltf.scene} />;
};

const ToothModel = () => {
  return (
    <div style={{ width: "100%", height: "450px", position: "relative" }}>
      <Canvas
        camera={{ position: [0, 4, 6], fov: 40 }}
      >
        {/* Luces */}
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 4, 3]} intensity={1.2} castShadow />
        <directionalLight position={[-3, 2, -2]} intensity={0.5} />

        {/* Suspense para cargar modelo + environment */}
        <Suspense
          fallback={
            <Html center>
              <div
                style={{
                  color: "#555",
                  fontSize: "0.4rem",
                  textAlign: "center",
                  background: "rgba(255,255,255,0.8)",
                  padding: "0.5rem 1rem",
                  borderRadius: "8px",
                }}
              >
                <Image height={450} width={450} src="/models/loader.png" alt="" />
              </div>
            </Html>
          }
        >
          {/* Modelo 3D con movimiento */}
          <CardTooth3D />

          {/* Environment suave */}
          <Environment preset="studio" background={false} />

          {/* Precarga de assets */}
          <Preload all />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ToothModel;
