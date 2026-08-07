import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

// A rotating sphere of connected nodes — a "data network" —
// standing in for the subject: data analytics turns scattered points into structure.
function Nodes({ count = 90, radius = 3.4 }) {
  const groupRef = useRef();
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      // Fibonacci sphere distribution for even spacing
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = ((1 + Math.sqrt(5)) * Math.PI) * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      pts.push(new THREE.Vector3(x * radius, y * radius, z * radius));
    }
    return pts;
  }, [count, radius]);

  const lineSegments = useMemo(() => {
    const positions = [];
    const maxDist = radius * 0.62;
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const d = points[i].distanceTo(points[j]);
        if (d < maxDist) {
          positions.push(points[i].x, points[i].y, points[i].z);
          positions.push(points[j].x, points[j].y, points[j].z);
        }
      }
    }
    return new Float32Array(positions);
  }, [points, radius]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.12;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.15;
    }
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={lineSegments.length / 3}
            array={lineSegments}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#2FE6C6" transparent opacity={0.22} />
      </lineSegments>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshBasicMaterial color={i % 7 === 0 ? "#F5B84F" : "#9FF3E4"} />
        </mesh>
      ))}
    </group>
  );
}

export default function DataConstellation() {
  return (
    <group>
      <Nodes />
    </group>
  );
}
