
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";

import FloatingIsland from "./FloatingIsland";
import ParticleField from "./ParticleField";
import NPCCharacter from "./NPCCharacter";
import RealmEnvironment from "./RealmEnvironment";

import type { RealmId } from "../../../types/algoquest";

interface QuestWorldProps {
  currentRealmId: RealmId;
  viewMode: "hub" | "realm";
  onSelectWorld?: (world: string) => void;
  onNPCInteract?: (npcId: string) => void;
}

function WorldScene({
  currentRealmId,
  viewMode,
  onSelectWorld,
  onNPCInteract,
}: QuestWorldProps) {
  return (
    <>
      {viewMode === "hub" ? (
        <>
          <color attach="background" args={["#080817"]} />
          <fog attach="fog" args={["#080817", 18, 55]} />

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

          {/* KINGDOM OF ARRAYS */}
          <Float speed={0.6} rotationIntensity={0.02} floatIntensity={0.15}>
            <FloatingIsland
              position={[0, 0, 0]}
              scale={1.25}
              title="KINGDOM OF ARRAYS"
              color="#a855f7"
              onPortalClick={() => onSelectWorld?.("Arrays")}
            />
          </Float>

          {/* HUB NPCs */}
          {onNPCInteract && (
            <>
              <NPCCharacter
                id="elder-aldric"
                name="Elder Aldric"
                title="Keeper of Knowledge"
                position={[-2.8, 0.2, 1.5]}
                color="#7952c7"
                onInteract={onNPCInteract}
              />

              <NPCCharacter
                id="captain-theron"
                name="Captain Theron"
                title="Royal Guard"
                position={[2.8, 0.2, 1.2]}
                color="#3976a9"
                onInteract={onNPCInteract}
              />

              <NPCCharacter
                id="merchant-elara"
                name="Elara"
                title="Wandering Merchant"
                position={[0.8, 0.2, -2.8]}
                color="#b77a43"
                onInteract={onNPCInteract}
              />
            </>
          )}

          {/* SORTING WILDS */}
          <Float speed={0.8} floatIntensity={0.2}>
            <FloatingIsland
              position={[-8, -1.5, -5]}
              scale={0.7}
              title="SORTING WILDS"
              color="#38bdf8"
              onPortalClick={() => onSelectWorld?.("Sorting")}
            />
          </Float>

          {/* TITAN HIGHLANDS */}
          <Float speed={0.7} floatIntensity={0.2}>
            <FloatingIsland
              position={[8, -1, -5]}
              scale={0.7}
              title="TITAN HIGHLANDS"
              color="#f472b6"
              onPortalClick={() => onSelectWorld?.("Trees")}
            />
          </Float>

          {/* QUANTUM FRONTIER */}
          <Float speed={0.9} floatIntensity={0.2}>
            <FloatingIsland
              position={[0, -2.5, -12]}
              scale={0.75}
              title="QUANTUM FRONTIER"
              color="#fbbf24"
              onPortalClick={() => onSelectWorld?.("Graphs")}
            />
          </Float>
        </>
      ) : (
        <>
          <RealmEnvironment realmId={currentRealmId} />

          <Stars
            radius={100}
            depth={50}
            count={1200}
            factor={3}
            fade
            speed={0.2}
          />
        </>
      )}

      <OrbitControls
        makeDefault
        enablePan
        enabled
        enableZoom
        enableRotate
        minDistance={7}
        maxDistance={28}
        maxPolarAngle={Math.PI / 2.05}
        minPolarAngle={0.45}
        target={viewMode === "hub" ? [0, 0, -3] : [0, 1, 0]}
        dampingFactor={0.06}
        enableDamping
      />
    </>
  );
}

export default function QuestWorld(props: QuestWorldProps) {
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
      <WorldScene {...props} />
    </Canvas>
  );
}
