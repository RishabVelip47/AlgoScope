
import { Float } from "@react-three/drei";

function Tree({
  position,
  scale = 1,
}: {
  position: [number, number, number];
  scale?: number;
}) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.8, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.2, 1.6, 8]} />
        <meshStandardMaterial color="#60432c" />
      </mesh>

      <mesh position={[0, 1.8, 0]} castShadow>
        <coneGeometry args={[0.9, 2.1, 8]} />
        <meshStandardMaterial color="#285d40" roughness={1} />
      </mesh>

      <mesh position={[0, 2.5, 0]} castShadow>
        <coneGeometry args={[0.65, 1.7, 8]} />
        <meshStandardMaterial color="#39794a" roughness={1} />
      </mesh>
    </group>
  );
}

function CastleTower({
  position,
}: {
  position: [number, number, number];
}) {
  return (
    <group position={position}>
      <mesh position={[0, 1.5, 0]} castShadow>
        <cylinderGeometry args={[0.9, 1.05, 3, 8]} />
        <meshStandardMaterial color="#9b927e" roughness={0.9} />
      </mesh>

      <mesh position={[0, 3.35, 0]} castShadow>
        <coneGeometry args={[1.15, 1.2, 8]} />
        <meshStandardMaterial color="#713d3d" roughness={0.8} />
      </mesh>

      <mesh position={[0, 1.8, 0.91]}>
        <boxGeometry args={[0.22, 0.65, 0.08]} />
        <meshStandardMaterial
          color="#ffbd67"
          emissive="#ff9b35"
          emissiveIntensity={2}
        />
      </mesh>

      <mesh position={[0, 3.98, 0]}>
        <sphereGeometry args={[0.09]} />
        <meshBasicMaterial color="#ffd78a" />
      </mesh>
    </group>
  );
}

function Castle() {
  return (
    <group position={[0, 0, -12]}>
      {/* Main castle */}
      <mesh position={[0, 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[8, 4, 5]} />
        <meshStandardMaterial color="#a99d86" roughness={0.9} />
      </mesh>

      {/* Main roof */}
      <mesh position={[0, 4.5, 0]} castShadow>
        <coneGeometry args={[3.2, 2, 4]} />
        <meshStandardMaterial color="#743f42" />
      </mesh>

      {/* Castle towers */}
      <CastleTower position={[-4, 0, -2.5]} />
      <CastleTower position={[4, 0, -2.5]} />
      <CastleTower position={[-4, 0, 2.5]} />
      <CastleTower position={[4, 0, 2.5]} />

      {/* Entrance */}
      <mesh position={[0, 1, 2.56]}>
        <boxGeometry args={[1.5, 2, 0.15]} />
        <meshStandardMaterial color="#392b29" />
      </mesh>

      {/* Castle windows */}
      {[-2.5, -1, 1, 2.5].map((x) => (
        <mesh key={x} position={[x, 2.6, 2.57]}>
          <boxGeometry args={[0.35, 0.65, 0.08]} />
          <meshStandardMaterial
            color="#ffd28a"
            emissive="#ffae48"
            emissiveIntensity={1.8}
          />
        </mesh>
      ))}
    </group>
  );
}

function Mountains() {
  const mountains = [
    [-17, 0, -22, 8],
    [-10, 0, -25, 11],
    [0, 0, -28, 13],
    [12, 0, -25, 10],
    [19, 0, -20, 8],
  ] as const;

  return (
    <group>
      {mountains.map(([x, y, z, height], index) => (
        <mesh
          key={index}
          position={[x, y + height / 2, z]}
          scale={[1.5, height / 5, 1]}
        >
          <coneGeometry args={[5, height, 5]} />
          <meshStandardMaterial
            color={index % 2 === 0 ? "#526b68" : "#65766c"}
            roughness={1}
          />
        </mesh>
      ))}
    </group>
  );
}

function StonePath() {
  return (
    <group position={[0, 0.04, -2]}>
      {Array.from({ length: 12 }).map((_, index) => (
        <mesh
          key={index}
          position={[0, 0, -index * 0.85]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <circleGeometry args={[0.8, 6]} />
          <meshStandardMaterial color="#a99a80" roughness={1} />
        </mesh>
      ))}
    </group>
  );
}

export default function KingdomEnvironment() {
  return (
    <group>
      {/* Environment lighting */}
      <ambientLight intensity={0.7} color="#ffe5c2" />

      <directionalLight
        position={[-10, 16, 8]}
        intensity={2.2}
        color="#ffe0a8"
        castShadow
      />

      <hemisphereLight
        args={["#a9d9ff", "#344b31", 0.8]}
      />

      <fog attach="fog" args={["#a8b9b0", 22, 65]} />

      {/* Ground */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -0.15, 0]}
        receiveShadow
      >
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial
          color="#496e48"
          roughness={1}
        />
      </mesh>

      {/* Rolling terrain */}
      {[
        [-10, 0, 4, 5, 1.3, 4],
        [11, 0, 2, 5, 1.1, 5],
        [-13, 0, -10, 6, 1.5, 5],
        [13, 0, -13, 6, 1.3, 6],
      ].map((hill, index) => (
        <mesh
          key={index}
          position={[hill[0], hill[1] - 0.4, hill[2]]}
          scale={[hill[3], hill[4], hill[5]]}
        >
          <sphereGeometry args={[1, 16, 12]} />
          <meshStandardMaterial color="#587a4b" roughness={1} />
        </mesh>
      ))}

      {/* Distant mountains */}
      <Mountains />

      {/* Castle */}
      <Castle />

      {/* Stone road */}
      <StonePath />

      {/* Trees on both sides */}
      {[
        [-7, 0, 3],
        [-9, 0, -3],
        [-7, 0, -9],
        [-11, 0, -15],
        [7, 0, 3],
        [9, 0, -3],
        [7, 0, -9],
        [11, 0, -15],
        [-16, 0, 5],
        [16, 0, 5],
      ].map((position, index) => (
        <Tree
          key={index}
          position={position as [number, number, number]}
          scale={0.8 + (index % 3) * 0.18}
        />
      ))}

      {/* Magical crystals */}
      {[
        [-4, 0, 0],
        [4, 0, -5],
        [-5, 0, -15],
        [5, 0, -17],
      ].map((position, index) => (
        <Float
          key={index}
          speed={1.2 + index * 0.2}
          floatIntensity={0.3}
        >
          <group position={position as [number, number, number]}>
            <mesh position={[0, 0.8, 0]}>
              <octahedronGeometry args={[0.4]} />
              <meshStandardMaterial
                color="#f5c76b"
                emissive="#e9a83c"
                emissiveIntensity={1.5}
                metalness={0.5}
              />
            </mesh>

            <pointLight
              position={[0, 1, 0]}
              color="#ffc66e"
              intensity={1.5}
              distance={4}
            />
          </group>
        </Float>
      ))}
    </group>
  );
}
