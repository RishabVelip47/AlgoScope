
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import * as THREE from "three";

interface PortalProps {
  position: [number, number, number];
  title: string;
  color?: string;
  onClick?: () => void;
}

export default function Portal({
  position,
  title,
  color = "#a855f7",
  onClick,
}: PortalProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.25;
    }

    if (coreRef.current) {
      const pulse =
        1 + Math.sin(state.clock.elapsedTime * 2) * 0.08;

      coreRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  function handleClick(event: {
    stopPropagation: () => void;
  }) {
    event.stopPropagation();
    onClick?.();
  }

  return (
    <group position={position}>
      {/* LARGE INVISIBLE CLICK TARGET */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 0.04]}
        onClick={handleClick}
      >
        <circleGeometry args={[1.4, 64]} />
        <meshBasicMaterial
          transparent
          opacity={0}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* ANIMATED PORTAL RINGS */}
      <group ref={groupRef}>
        <mesh
          rotation={[Math.PI / 2, 0, 0]}
          onClick={handleClick}
        >
          <torusGeometry args={[1.15, 0.075, 16, 80]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={3}
            metalness={0.7}
            roughness={0.2}
          />
        </mesh>

        <mesh
          rotation={[Math.PI / 2, 0, 0]}
          onClick={handleClick}
        >
          <torusGeometry args={[0.92, 0.025, 12, 80]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </group>

      {/* PORTAL ENERGY CORE */}
      <mesh
        ref={coreRef}
        rotation={[Math.PI / 2, 0, 0]}
        onClick={handleClick}
      >
        <circleGeometry args={[0.85, 64]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.35}
          side={THREE.DoubleSide}
          depthWrite={false}
        />
      </mesh>

      {/* GLOW */}
      <pointLight
        color={color}
        intensity={3}
        distance={5}
      />

      {/* PORTAL NAME */}
      <Text
        position={[0, 1.65, 0]}
        fontSize={0.27}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.015}
        outlineColor={color}
      >
        {title}
      </Text>
    </group>
  );
}
