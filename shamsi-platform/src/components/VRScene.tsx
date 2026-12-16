"use client";

import { Canvas, useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as THREE from "three";

function Roof() {
  // السطح الافتراضي (يُستبدل لاحقاً بنموذج من بليندر)
  return (
    <mesh>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#e0d8b0" />
    </mesh>
  );
}

function WaterTank() {
  // خزان المياه المسبب للظل (يُستبدل لاحقاً بنموذج من بليندر)
  return (
    <group position={[5, 1, 0]}>
      <mesh>
        <cylinderGeometry args={[1.5, 3, 16]} />
        <meshStandardMaterial color="#87ceeb" transparent opacity={0.8} />
      </mesh>
    </group>
  );
}

function SunLight() {
  return (
    <directionalLight
      position={[10, 20, 10]}
      intensity={1}
      castShadow
      color="#fff5e1"
    >
      <ambientLight intensity={0.3} />
    </directionalLight>
  );
}

/**
 * نموذج لوح شمسي يتم تحميله من المجلد العام (public/models)
 * يمكن استبداله بملف .glb实际 عند التصدير من بليندر
 */
function SolarPanelModel() {
  const model = useLoader(GLTFLoader, "/models/solar_panel.glb");

  if (!model) {
    return null;
  }

  return <primitive object={model.scene} position={[0, 0.5, 0]} />;
}

export function VRScene() {
  return (
    <Canvas shadows camera={{ position: [0, 10, 15], fov: 45 }}>
      <Roof />
      <WaterTank />
      <SunLight />
      {/*ará scenallopload: <SolarPanelModel /> */}
    </Canvas>
  );
}
