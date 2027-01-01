
import { Float } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function NeonBuilding({
  position,
  height,
  color,
  width = 2,
}: {
  position: [number, number, number];
  height: number;
  color: string;
  width?: number;
}) {
  const floors = Math.floor(height / 1.1);

  return (
    <group position={position}>
      {/* Main building */}
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[width, height, width]} />
        <meshStandardMaterial
          color="#111a35"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Glowing rooftop */}
      <mesh position={[0, height + 0.04, 0]}>
        <boxGeometry args={[width + 0.12, 0.12, width + 0.12]} />
        <meshBasicMaterial color={color} />
      </mesh>

      {/* Vertical neon strips */}
      {[-width / 2, width / 2].map((x, index) => (
        <mesh
          key={index}
          position={[x, height / 2, width / 2 + 0.015]}
        >
          <boxGeometry args={[0.045, height * 0.85, 0.035]} />
          <meshBasicMaterial color={color} />
        </mesh>
      ))}

      {/* Glowing windows */}
      {Array.from({ length: floors }).map((_, index) => (
        <group key={index}>
          {[-0.5, 0.5].map((x) => (
            <mesh
              key={x}
              position={[x * width * 0.55, 0.8 + index * 1.1, width / 2 + 0.025]}
            >
              <boxGeometry args={[0.35, 0.48, 0.04]} />
              <meshBasicMaterial
                color={index % 2 === 0 ? color : "#3d9cff"}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Building antenna */}
      <mesh position={[0, height + 0.7, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 1.3, 8]} />
        <meshBasicMaterial color={color} />
      </mesh>

      <pointLight
        position={[0, height + 0.5, 0]}
        color={color}
        intensity={1.5}
        distance={5}
      />
    </group>
  );
}

function CyberCore() {
  const ringRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.35;
    }

    if (coreRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.08;
      coreRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group position={[0, 0, -8]}>
      {/* Core platform */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[4, 4.5, 0.5, 8]} />
        <meshStandardMaterial
          color="#111b35"
          metalness={0.8}
          roughness={0.25}
        />
      </mesh>

      {/* Energy rings */}
      <group ref={ringRef} position={[0, 3, 0]}>
        {[2, 2.7, 3.4].map((radius, index) => (
          <mesh
            key={index}
            rotation={[
              Math.PI / 2 + index * 0.4,
              index * 0.5,
              index * 0.3,
            ]}
          >
            <torusGeometry args={[radius, 0.055, 12, 80]} />
            <meshBasicMaterial
              color={index % 2 === 0 ? "#00e5ff" : "#a855f7"}
            />
          </mesh>
        ))}
      </group>

      {/* Floating energy core */}
      <mesh ref={coreRef} position={[0, 3, 0]}>
        <icosahedronGeometry args={[1.15, 2]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#0891b2"
          emissiveIntensity={3}
          metalness={0.8}
          roughness={0.15}
        />
      </mesh>

      <pointLight
        position={[0, 3, 0]}
        color="#00e5ff"
        intensity={8}
        distance={15}
      />
    </group>
  );
}

function NeonRoad({
  position,
  rotation = 0,
  length = 40,
}: {
  position: [number, number, number];
  rotation?: number;
  length?: number;
}) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      <mesh position={[0, 0, 0]} receiveShadow>
        <boxGeometry args={[3, 0.12, length]} />
        <meshStandardMaterial
          color="#080e20"
          metalness={0.7}
          roughness={0.35}
        />
      </mesh>

      {[-1.35, 1.35].map((x) => (
        <mesh key={x} position={[x, 0.08, 0]}>
          <boxGeometry args={[0.055, 0.035, length]} />
          <meshBasicMaterial color="#00d9ff" />
        </mesh>
      ))}

      {Array.from({ length: 12 }).map((_, index) => (
        <mesh
          key={index}
          position={[0, 0.09, -length / 2 + index * 3.5]}
        >
          <boxGeometry args={[0.12, 0.025, 1.3]} />
          <meshBasicMaterial color="#8b5cf6" />
        </mesh>
      ))}
    </group>
  );
}

function Hologram({
  position,
  color,

}: {
  position: [number, number, number];
  color: string;
  label: string;
}) {
  return (
    <Float speed={2} floatIntensity={0.25} rotationIntensity={0.05}>
      <group position={position}>
        {/* Holographic frame */}
        <mesh>
          <boxGeometry args={[2.5, 1.5, 0.08]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.12}
          />
        </mesh>

        <mesh position={[0, 0, 0.06]}>
          <boxGeometry args={[2.35, 1.35, 0.025]} />
          <meshBasicMaterial
            color={color}
            wireframe
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* Decorative hologram bars */}
        {[-0.4, 0, 0.4].map((y, index) => (
          <mesh key={index} position={[0, y, 0.09]}>
            <boxGeometry args={[1.5 - index * 0.25, 0.035, 0.025]} />
            <meshBasicMaterial color={color} />
          </mesh>
        ))}

        {/* Label */}
        <mesh position={[0, 0.85, 0]}>
          <boxGeometry args={[2.6, 0.04, 0.04]} />
          <meshBasicMaterial color={color} />
        </mesh>
      </group>
    </Float>
  );
}

function FloatingDrone({
  position,
}: {
  position: [number, number, number];
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y =
        position[1] + Math.sin(state.clock.elapsedTime * 1.5 + position[0]) * 0.3;

      ref.current.rotation.y += 0.005;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh>
        <octahedronGeometry args={[0.45, 1]} />
        <meshStandardMaterial
          color="#303c61"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.13, 12, 12]} />
        <meshBasicMaterial color="#00e5ff" />
      </mesh>

      <pointLight color="#00e5ff" intensity={1.5} distance={4} />
    </group>
  );
}

function DigitalParticles() {
  const particles = Array.from({ length: 35 }, (_, index) => ({
    position: [
      ((index * 17) % 35) - 17,
      1 + ((index * 7) % 12),
      -((index * 11) % 35),
    ] as [number, number, number],
    color: index % 2 === 0 ? "#00e5ff" : "#a855f7",
  }));

  return (
    <group>
      {particles.map((particle, index) => (
        <Float
          key={index}
          speed={0.5 + (index % 4) * 0.3}
          floatIntensity={0.8}
        >
          <mesh position={particle.position}>
            <boxGeometry args={[0.07, 0.07, 0.07]} />
            <meshBasicMaterial color={particle.color} />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function CyberNexusEnvironment() {
  return (
    <group>
      {/* Cyberpunk atmosphere */}
      <ambientLight intensity={0.4} color="#7184c9" />

      <hemisphereLight args={["#263c75", "#090b20", 0.8]} />

      <directionalLight
        position={[8, 15, 5]}
        intensity={1.2}
        color="#7c9cff"
        castShadow
      />

      <fog attach="fog" args={["#080b20", 20, 65]} />

      {/* City ground */}
      <mesh
        position={[0, -0.25, -8]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color="#10172c"
          metalness={0.45}
          roughness={0.7}
        />
      </mesh>

      {/* City buildings */}
      <NeonBuilding position={[-9, 0, -5]} height={10} color="#a855f7" />
      <NeonBuilding position={[-13, 0, -14]} height={15} color="#00d9ff" />
      <NeonBuilding position={[-8, 0, -20]} height={8} color="#ec4899" />
      <NeonBuilding position={[9, 0, -5]} height={13} color="#00d9ff" />
      <NeonBuilding position={[14, 0, -14]} height={17} color="#a855f7" />
      <NeonBuilding position={[8, 0, -21]} height={10} color="#ec4899" />
      <NeonBuilding position={[-17, 0, 3]} height={8} color="#00d9ff" />
      <NeonBuilding position={[17, 0, 3]} height={11} color="#a855f7" />
      <NeonBuilding position={[-18, 0, -24]} height={12} color="#ec4899" />
      <NeonBuilding position={[19, 0, -25]} height={14} color="#00d9ff" />

      {/* Main energy structure */}
      <CyberCore />

      {/* Neon road network */}
      <NeonRoad position={[0, 0.05, 2]} length={55} />
      <NeonRoad
        position={[-6, 0.05, -8]}
        rotation={Math.PI / 2}
        length={40}
      />
      <NeonRoad
        position={[6, 0.05, -8]}
        rotation={Math.PI / 2}
        length={40}
      />

      {/* Holographic billboards */}
      <Hologram
        position={[-7, 5, -5]}
        color="#00e5ff"
        label="SYSTEM"
      />

      <Hologram
        position={[8, 6, -12]}
        color="#c084fc"
        label="DATA"
      />

      <Hologram
        position={[0, 7, -19]}
        color="#f472b6"
        label="NEXUS"
      />

      {/* Flying drones */}
      <FloatingDrone position={[-5, 5, -2]} />
      <FloatingDrone position={[7, 7, -10]} />
      <FloatingDrone position={[12, 4, 3]} />

      {/* Digital particles */}
      <DigitalParticles />

      {/* City accent lighting */}
      <pointLight
        position={[-10, 5, -8]}
        color="#a855f7"
        intensity={5}
        distance={20}
      />

      <pointLight
        position={[10, 5, -8]}
        color="#00d9ff"
        intensity={5}
        distance={20}
      />

      <pointLight
        position={[0, 5, 5]}
        color="#ec4899"
        intensity={3}
        distance={15}
      />
    </group>
  );
}
