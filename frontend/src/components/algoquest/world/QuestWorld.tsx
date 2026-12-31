import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Stars,
  Float,
} from "@react-three/drei";

import FloatingIsland from "./FloatingIsland";
import ParticleField from "./ParticleField";

interface QuestWorldProps {
  onSelectWorld?: (world: string) => void;
}

function WorldScene({
  onSelectWorld,
}: QuestWorldProps) {
  return (
    <>
      <color attach="background" args={["#080817"]} />

      <fog attach="fog" args={["#080817", 18, 55]} />

      {/* Lighting */}
      <ambientLight intensity={0.6} />

      <directionalLight
        position={[8, 12, 6]}
        intensity={2}
        castShadow
      />

      <pointLight
        position={[-8, 5, -5]}
        color="#8b5cf6"
        intensity={35}
        distance={35}
      />

      <pointLight
        position={[8, 4, 8]}
        color="#06b6d4"
        intensity={25}
        distance={30}
      />

      {/* Space environment */}
      <Stars
        radius={90}
        depth={60}
        count={2500}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />

      <ParticleField />

      {/* Central island */}
      <Float
        speed={0.6}
        rotationIntensity={0.02}
        floatIntensity={0.15}
      >
        <FloatingIsland
          position={[0, 0, 0]}
          scale={1.25}
          title="ARRAY REALM"
          color="#a855f7"
          onPortalClick={() => onSelectWorld?.("Arrays")}
        />
      </Float>

      {/* Surrounding islands */}
      <Float speed={0.8} floatIntensity={0.2}>
        <FloatingIsland
          position={[-8, -1.5, -5]}
          scale={0.7}
          title="SORTING"
          color="#38bdf8"
          onPortalClick={() => onSelectWorld?.("Sorting")}
        />
      </Float>

      <Float speed={0.7} floatIntensity={0.2}>
        <FloatingIsland
          position={[8, -1, -5]}
          scale={0.7}
          title="TREES"
          color="#f472b6"
          onPortalClick={() => onSelectWorld?.("Trees")}
        />
      </Float>

      <Float speed={0.9} floatIntensity={0.2}>
        <FloatingIsland
          position={[0, -2.5, -12]}
          scale={0.75}
          title="GRAPHS"
          color="#fbbf24"
          onPortalClick={() => onSelectWorld?.("Graphs")}
        />
      </Float>

      {/* Camera */}
      <OrbitControls
        makeDefault
        enablePan
        enableZoom
        enableRotate
        minDistance={7}
        maxDistance={28}
        maxPolarAngle={Math.PI / 2.05}
        minPolarAngle={0.45}
        target={[0, 0, -3]}
        dampingFactor={0.06}
        enableDamping
      />
    </>
  );
}

export default function QuestWorld({
  onSelectWorld,
}: QuestWorldProps) {
  return (
    <Canvas
      camera={{
        position: [13, 11, 19],
        fov: 48,
        near: 0.1,
        far: 150,
      }}
      shadows
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: false }}
    >
      <WorldScene onSelectWorld={onSelectWorld} />
    </Canvas>
  );
}