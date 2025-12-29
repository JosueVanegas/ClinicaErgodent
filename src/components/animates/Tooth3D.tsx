"use client"
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Environment } from "@react-three/drei";
import CardTooth3D from "./CardTooth3D";

const ToothModel = () => {
  return (
    <div style={{ width: "100%", height: "450px" }}>
      <Canvas
        camera={{
          position: [0, 4, 6], // más lejos y un poco arriba
          fov: 40,
        }}
      >
        {/* Luces premium */}
        <ambientLight intensity={0.6} />
        <directionalLight
          position={[2, 4, 3]}
          intensity={1.2}
          castShadow
        />
        <directionalLight
          position={[-3, 2, -2]}
          intensity={0.5}
        />

        {/* Environment suave tipo estudio */}
        <Suspense fallback={null}>
          <Environment preset="studio" />
          <CardTooth3D />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ToothModel;