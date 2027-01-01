
import { useState } from "react";
import { Html } from "@react-three/drei";

interface NPCCharacterProps {
  id: string;
  name: string;
  title: string;
  position: [number, number, number];
  color: string;
  onInteract: (id: string) => void;
}

export default function NPCCharacter({
  id,
  name,
  title,
  position,
  color,
  onInteract,
}: NPCCharacterProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={position}>
      <group
        scale={hovered ? 1.08 : 1}
        onClick={(event) => {
          event.stopPropagation();
          onInteract(id);
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        {/* Character shadow */}
        <mesh
          position={[0, 0.04, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <circleGeometry args={[0.48, 24]} />
          <meshBasicMaterial
            color="#000000"
            transparent
            opacity={0.35}
          />
        </mesh>

        {/* Robe / body */}
        <mesh position={[0, 0.72, 0]} castShadow>
          <cylinderGeometry args={[0.23, 0.4, 0.9, 12]} />
          <meshStandardMaterial
            color={color}
            roughness={0.8}
          />
        </mesh>

        {/* Head */}
        <mesh position={[0, 1.36, 0]} castShadow>
          <sphereGeometry args={[0.25, 16, 16]} />
          <meshStandardMaterial
            color="#e8bd98"
            roughness={0.85}
          />
        </mesh>

        {/* Hair */}
        <mesh position={[0, 1.51, -0.035]}>
          <sphereGeometry
            args={[0.255, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2]}
          />
          <meshStandardMaterial color="#49352f" />
        </mesh>

        {/* Character staff */}
        <mesh position={[0.37, 0.83, 0]}>
          <cylinderGeometry args={[0.025, 0.035, 1.1, 8]} />
          <meshStandardMaterial color="#8b633e" />
        </mesh>

        {/* Staff crystal */}
        <mesh position={[0.37, 1.42, 0]}>
          <octahedronGeometry args={[0.12]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={2}
          />
        </mesh>

        {/* Interaction indicator */}
        <mesh position={[0, 1.95, 0]}>
          <sphereGeometry args={[0.09, 12, 12]} />
          <meshBasicMaterial
            color={hovered ? "#ffffff" : "#c4a5ff"}
          />
        </mesh>

        <Html
          position={[0, 2.35, 0]}
          center
          distanceFactor={10}
          style={{ pointerEvents: "none" }}
        >
          <div
            style={{
              padding: "7px 12px",
              borderRadius: "8px",
              background: "rgba(12, 10, 30, 0.9)",
              border: "1px solid rgba(180, 145, 255, 0.6)",
              color: "white",
              whiteSpace: "nowrap",
              textAlign: "center",
              fontFamily: "sans-serif",
              boxShadow: "0 0 15px rgba(139, 92, 246, 0.3)",
            }}
          >
            <div style={{ fontWeight: 800, fontSize: "12px" }}>
              {name}
            </div>
            <div style={{ fontSize: "9px", color: "#b9a7e8" }}>
              {hovered ? "CLICK TO TALK" : title}
            </div>
          </div>
        </Html>
      </group>
    </group>
  );
}
