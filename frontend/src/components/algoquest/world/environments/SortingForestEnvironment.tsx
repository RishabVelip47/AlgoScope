
import { Float } from "@react-three/drei";

function AncientTree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Massive tree trunk */}
      <mesh position={[0, 2.5, 0]} castShadow>
        <cylinderGeometry args={[0.35, 0.65, 5, 10]} />
        <meshStandardMaterial color="#49382f" roughness={1} />
      </mesh>

      {/* Main canopy */}
      <mesh position={[0, 5.5, 0]} castShadow>
        <icosahedronGeometry args={[2.2, 2]} />
        <meshStandardMaterial
          color="#205d45"
          roughness={1}
        />
      </mesh>

      {/* Upper canopy */}
      <mesh position={[0, 6.8, 0]}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshStandardMaterial
          color="#347d57"
          emissive="#164c39"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Glowing leaves */}
      {[
        [-1, 5.5, 0.8],
        [1.1, 6, -0.5],
        [0, 6.5, 1],
      ].map((p, index) => (
        <mesh key={index} position={p as [number, number, number]}>
          <sphereGeometry args={[0.35, 10, 10]} />
          <meshStandardMaterial
            color="#78dba0"
            emissive="#35c77c"
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </group>
  );
}

function GiantMushroom({
  position,
  scale = 1,
  color = "#bd6be8",
}: {
  position: [number, number, number];
  scale?: number;
  color?: string;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Stem */}
      <mesh position={[0, 0.65, 0]} castShadow>
        <cylinderGeometry args={[0.18, 0.25, 1.3, 10]} />
        <meshStandardMaterial color="#d9d2bd" />
      </mesh>

      {/* Cap */}
      <mesh position={[0, 1.4, 0]} castShadow>
        <sphereGeometry
          args={[0.85, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]}
        />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.65}
          roughness={0.7}
        />
      </mesh>

      {/* Magical glow */}
      <pointLight
        position={[0, 1.2, 0]}
        color={color}
        intensity={1.2}
        distance={4}
      />
    </group>
  );
}

function ForestBridge() {
  return (
    <group position={[0, 0.35, -3]}>
      {/* Wooden planks */}
      {Array.from({ length: 10 }).map((_, index) => (
        <mesh
          key={index}
          position={[0, 0, -index * 0.48]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[2.5, 0.16, 0.42]} />
          <meshStandardMaterial color="#795438" roughness={1} />
        </mesh>
      ))}

      {/* Bridge rails */}
      {[-1.25, 1.25].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.6, -2.15]}>
            <boxGeometry args={[0.12, 0.9, 4.8]} />
            <meshStandardMaterial color="#533a2b" />
          </mesh>

          {Array.from({ length: 5 }).map((_, index) => (
            <mesh
              key={index}
              position={[x, 0.15, -index * 0.95]}
            >
              <cylinderGeometry args={[0.07, 0.07, 0.9, 8]} />
              <meshStandardMaterial color="#8b6744" />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

function AncientRuins() {
  return (
    <group position={[9, 0, -12]}>
      {/* Broken pillars */}
      {[-2, 0, 2].map((x, index) => (
        <mesh
          key={index}
          position={[x, index === 1 ? 1.5 : 2, 0]}
          castShadow
        >
          <cylinderGeometry
            args={[0.3, 0.38, index === 1 ? 3 : 4, 8]}
          />
          <meshStandardMaterial color="#777d70" roughness={1} />
        </mesh>
      ))}

      {/* Ancient stone platform */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[3, 3.2, 0.3, 8]} />
        <meshStandardMaterial color="#555f54" roughness={1} />
      </mesh>

      {/* Ancient glowing symbol */}
      <mesh position={[0, 0.3, 0]}>
        <torusGeometry args={[1.1, 0.045, 8, 48]} />
        <meshBasicMaterial color="#71e8c0" />
      </mesh>
    </group>
  );
}

function Waterfall() {
  return (
    <group position={[-10, 2.5, -9]}>
      {/* Water source */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[4, 0.3, 3]} />
        <meshStandardMaterial
          color="#287f9a"
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>

      {/* Falling water */}
      <mesh position={[0, -2.5, 0]}>
        <planeGeometry args={[3.2, 5]} />
        <meshStandardMaterial
          color="#63d8ec"
          emissive="#1789a9"
          emissiveIntensity={0.5}
          transparent
          opacity={0.75}
          side={2}
        />
      </mesh>

      {/* Water glow */}
      <pointLight
        position={[0, -1, 1]}
        color="#42c9e8"
        intensity={2}
        distance={7}
      />
    </group>
  );
}

function Fireflies() {
  const positions: [number, number, number][] = [
    [-5, 2, 2],
    [-3, 3, -4],
    [4, 2.5, -2],
    [6, 3, -8],
    [-7, 2.5, -10],
    [2, 4, -12],
    [8, 2, 4],
    [-2, 3.5, -15],
    [5, 4, 3],
    [-8, 3, 5],
  ];

  return (
    <group>
      {positions.map((position, index) => (
        <Float
          key={index}
          speed={1 + index * 0.15}
          floatIntensity={1}
          rotationIntensity={0.3}
        >
          <mesh position={position}>
            <sphereGeometry args={[0.07, 8, 8]} />
            <meshBasicMaterial color="#a8ffcb" />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

export default function SortingForestEnvironment() {
  return (
    <group>
      {/* Forest atmosphere */}
      <ambientLight intensity={0.65} color="#a5e8ca" />

      <hemisphereLight
        args={["#83c9bd", "#172e27", 1]}
      />

      <directionalLight
        position={[-8, 15, 5]}
        intensity={1.4}
        color="#b6e8d0"
        castShadow
      />

      <pointLight
        position={[0, 5, -8]}
        color="#48d6a1"
        intensity={3}
        distance={25}
      />

      <fog attach="fog" args={["#173c35", 18, 55]} />

      {/* Forest floor */}
      <mesh
        position={[0, -0.2, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#294d37" roughness={1} />
      </mesh>

      {/* Ancient forest trees */}
      {[
        [-12, 0, -3],
        [-16, 0, -12],
        [-12, 0, -19],
        [12, 0, -4],
        [16, 0, -13],
        [12, 0, -20],
        [-8, 0, 8],
        [9, 0, 9],
        [18, 0, 3],
        [-19, 0, 4],
      ].map((position, index) => (
        <AncientTree
          key={index}
          position={position as [number, number, number]}
          scale={0.85 + (index % 3) * 0.2}
        />
      ))}

      {/* Magical mushrooms */}
      <GiantMushroom
        position={[-5, 0, -5]}
        scale={1.2}
        color="#b86ce8"
      />

      <GiantMushroom
        position={[5, 0, -8]}
        scale={0.9}
        color="#54d8b5"
      />

      <GiantMushroom
        position={[-8, 0, 5]}
        scale={0.7}
        color="#f18bca"
      />

      <GiantMushroom
        position={[8, 0, 4]}
        scale={1.1}
        color="#79aaff"
      />

      {/* Wooden bridge */}
      <ForestBridge />

      {/* Hidden ruins */}
      <AncientRuins />

      {/* Waterfall */}
      <Waterfall />

      {/* Floating magical fireflies */}
      <Fireflies />
    </group>
  );
}
