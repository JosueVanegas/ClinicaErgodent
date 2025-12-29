import { useGLTF } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const CardTooth3D = () => {
  const { scene } = useGLTF("/models/tooth.glb");
  const ref = useRef<THREE.Group>(null);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.004; // rotación suave
    }
  });

  return (
    <primitive
      ref={ref}
      object={scene}
      scale={1.3}
      position={[0, 0.5, 0]} // baja un poco el modelo para que la cámara lo vea mejor
    />
  );
};

export default CardTooth3D;