"use client";

function Hedge({ position, length }: { position: [number, number, number]; length: number }) {
  return (
    <mesh position={position} receiveShadow castShadow>
      <boxGeometry args={[length, 0.6, 0.6]} />
      <meshStandardMaterial color="#3a5a3f" roughness={0.9} />
    </mesh>
  );
}

function Tree({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.6, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.16, 1.2, 6]} />
        <meshStandardMaterial color="#5a4632" />
      </mesh>
      <mesh position={[0, 1.6, 0]} castShadow>
        <coneGeometry args={[0.9, 1.8, 8]} />
        <meshStandardMaterial color="#2f5536" roughness={0.85} />
      </mesh>
    </group>
  );
}

export default function Site() {
  const trees: [number, number, number][] = [];
  for (let i = -16; i <= 16; i += 4) {
    if (Math.abs(i) < 3) continue;
    trees.push([i, 0, 7]);
    trees.push([i, 0, -7]);
  }

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[80, 60]} />
        <meshStandardMaterial color="#4f7a52" roughness={1} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]} receiveShadow>
        <planeGeometry args={[22, 5]} />
        <meshStandardMaterial color="#cfc7b8" roughness={0.95} />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -9]}>
        <planeGeometry args={[7, 4]} />
        <meshStandardMaterial color="#2f6f8f" roughness={0.15} metalness={0.2} />
      </mesh>

      <Hedge position={[-9, 0.3, 4]} length={5} />
      <Hedge position={[9, 0.3, 4]} length={5} />
      <Hedge position={[-9, 0.3, -4]} length={5} />
      <Hedge position={[9, 0.3, -4]} length={5} />

      {trees.map((p, i) => (
        <Tree key={i} position={p} />
      ))}
    </group>
  );
}
