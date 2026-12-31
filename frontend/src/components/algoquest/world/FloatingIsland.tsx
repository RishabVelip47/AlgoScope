
import { useRef } from "react";
import { Float } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import Portal from "./Portal";

interface FloatingIslandProps {
  position: [number, number, number];
  scale?: number;
  title: string;
  color: string;
  onPortalClick?: () => void;
}

const debrisPositions: [number, number, number, number][] = [
  [-3.8, 0.1, -1.2, 0.35],
  [3.7, -0.2, 1.1, 0.28],
  [-1.8, 1.1, 3.2, 0.22],
  [2.4, 1.4, -2.8, 0.3],
  [0.4, -1.5, 3.4, 0.25],
  [-3.2, 0.8, 2.2, 0.2],
];

export default function FloatingIsland({
  position,
  scale = 1,
  title,
  color,
  onPortalClick,
}: FloatingIslandProps) {
  const debrisRef = useRef<THREE.Group>(null);
  const energyRingRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (debrisRef.current) {
      debrisRef.current.rotation.y += delta * 0.08;
    }

    if (energyRingRef.current) {
      const pulse =
        1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.025;

      energyRingRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <group position={position} scale={scale}>
      {/* Main rocky island body */}
      <mesh position={[0, -0.65, 0]} castShadow receiveShadow>
        <dodecahedronGeometry args={[2.8, 1]} />
        <meshStandardMaterial
          color="#211b35"
          roughness={0.95}
          metalness={0.15}
        />
      </mesh>

      {/* Upper island platform */}
      <mesh position={[0, 0.1, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[3.25, 3.1, 0.3, 8]} />
        <meshStandardMaterial
          color="#34304e"
          metalness={0.55}
          roughness={0.55}
        />
      </mesh>

      {/* Dark top surface */}
      <mesh position={[0, 0.27, 0]} receiveShadow>
        <cylinderGeometry args={[2.95, 2.95, 0.08, 8]} />
        <meshStandardMaterial
          color="#17172b"
          metalness={0.75}
          roughness={0.3}
        />
      </mesh>

      {/* Glowing island border */}
      <mesh position={[0, -0.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[3.2, 0.045, 12, 80]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* Animated energy ring */}
      <mesh
        ref={energyRingRef}
        position={[0, -0.3, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[3.65, 0.025, 10, 100]} />
        <meshBasicMaterial
          color={color}
          transparent
          opacity={0.65}
        />
      </mesh>

      {/* Floating crystal formations */}
      {[
        [-2.2, 0.65, -1.8],
        [2.3, 0.5, -1.4],
        [-2.1, 0.55, 1.8],
        [2.2, 0.65, 1.7],
      ].map((crystal, index) => (
        <Float
          key={index}
          speed={1.5 + index * 0.3}
          rotationIntensity={0.6}
          floatIntensity={0.4}
        >
          <group
            position={crystal as [number, number, number]}
            rotation={[0.2, index, 0.4]}
          >
            <mesh castShadow>
              <octahedronGeometry args={[0.32, 0]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={2.5}
                metalness={0.5}
                roughness={0.2}
              />
            </mesh>

            <pointLight
              color={color}
              intensity={1.5}
              distance={3}
            />
          </group>
        </Float>
      ))}

      {/* Ancient stone pillars */}
      {[
        [-1.9, 0.65, -1.9],
        [1.9, 0.65, -1.9],
        [-1.9, 0.65, 1.9],
        [1.9, 0.65, 1.9],
      ].map((pillar, index) => (
        <group
          key={`pillar-${index}`}
          position={pillar as [number, number, number]}
        >
          <mesh castShadow>
            <cylinderGeometry args={[0.12, 0.18, 0.9, 6]} />
            <meshStandardMaterial
              color="#51466d"
              metalness={0.6}
              roughness={0.65}
            />
          </mesh>

          <mesh position={[0, 0.48, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.08, 6]} />
            <meshStandardMaterial
              color={color}
              emissive={color}
              emissiveIntensity={2}
            />
          </mesh>
        </group>
      ))}

      {/* Orbiting floating rock fragments */}
      <group ref={debrisRef}>
        {debrisPositions.map((debris, index) => (
          <Float
            key={`debris-${index}`}
            speed={0.8 + index * 0.15}
            rotationIntensity={0.5}
            floatIntensity={0.5}
          >
            <mesh
              position={[debris[0], debris[1], debris[2]]}
              scale={debris[3]}
              rotation={[index, index * 0.5, 0.3]}
              castShadow
            >
              <dodecahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color="#48405f"
                roughness={0.9}
                metalness={0.2}
              />
            </mesh>
          </Float>
        ))}
      </group>

      {/* Central portal */}
      <Portal
        position={[0, 1.25, 0]}
        title={title}
        color={color}
        onClick={onPortalClick}
      />

      {/* Island lighting */}
      <pointLight
        position={[0, 1.5, 0]}
        color={color}
        intensity={3}
        distance={9}
      />

      <pointLight
        position={[0, -1, 0]}
        color={color}
        intensity={1.5}
        distance={5}
      />
    </group>
  );
}
