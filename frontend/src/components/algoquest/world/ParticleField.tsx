import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function ParticleField() {
  const particlesRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const points = new Float32Array(600 * 3);

    for (let i = 0; i < 600; i++) {
      points[i * 3] = (Math.random() - 0.5) * 70;
      points[i * 3 + 1] = Math.random() * 35 - 5;
      points[i * 3 + 2] = (Math.random() - 0.5) * 70;
    }

    return points;
  }, []);

  useFrame((_, delta) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += delta * 0.008;
      particlesRef.current.rotation.x += delta * 0.002;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#a78bfa"
        size={0.075}
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}