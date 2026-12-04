import { Center, Environment, OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import glassesModel from "../assets/sunglasses.glb?url";

function Glasses() {
  const { scene } = useGLTF(glassesModel);

  return (
    <Center>
      <primitive object={scene} scale={4.5} />
    </Center>
  );
}

export default function GlassesPreview() {
  return (
    <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={2} />

      <Suspense fallback={null}>
        <Glasses />
        <Environment preset="studio" />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1.5}
      />
    </Canvas>
  );
}

useGLTF.preload(glassesModel);
