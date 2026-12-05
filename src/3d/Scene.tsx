import { Environment, PerspectiveCamera } from "@react-three/drei";
import ThreeAmbient from "./Ambient";
import { useFrame } from "@react-three/fiber";
import { PerspectiveCamera as ThreePerspectiveCamera } from "three";
import { useRef } from "react";

/*
 *  Componente da cena principal
 *
 */

export default function Scene() {

  const cameraRef = useRef<ThreePerspectiveCamera>(null);

  useFrame(({ clock }) => {
    if (!cameraRef.current) return;
    const elapsed = clock.elapsedTime;

    cameraRef.current.position.x = -1.9 + Math.sin(elapsed * 0.4) * 0.15;
  });

  return (
    <>
      {/* Câmera */}
      <PerspectiveCamera
        ref={cameraRef}
        makeDefault
        position={[-1.9, 4, -3.5]}
        rotation={[-0.7, -1, -0.6]}
      />

      {/* Detalhes de ambiente */}
      <ambientLight intensity={1} />
      <Environment preset="sunset" />

      {/* Ambiente completo do Three.js */}
      <ThreeAmbient />
    </>
  );
}
