import { useRef, Suspense, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, OrbitControls, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

// Floating hologram ring
function HologramRing({ position, rotation, radius, color, speed }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x += speed * 0.3;
    ref.current.rotation.y += speed;
    const t = state.clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(t * 0.8 + position[0]) * 0.1;
  });

  return (
    <mesh ref={ref} position={position}>
      <torusGeometry args={[radius, 0.015, 8, 64]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.5}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

// Laptop model (stylized from primitives)
function Laptop({ position }) {
  const groupRef = useRef();
  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.05;
    groupRef.current.rotation.y = Math.sin(t * 0.3) * 0.05;
  });

  return (
    <group ref={groupRef} position={position} rotation={[0, 0.3, 0]}>
      {/* Base / keyboard */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.8, 0.06, 1.2]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Screen base hinge */}
      <mesh position={[0, 0.03, -0.58]}>
        <boxGeometry args={[1.8, 0.06, 0.06]} />
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Screen panel */}
      <group position={[0, 0.6, -0.6]} rotation={[Math.PI * 0.12, 0, 0]}>
        <mesh>
          <boxGeometry args={[1.8, 1.1, 0.04]} />
          <meshStandardMaterial color="#111" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Screen glow (display) */}
        <mesh position={[0, 0, 0.025]}>
          <boxGeometry args={[1.65, 1.0, 0.01]} />
          <meshStandardMaterial
            color="#050520"
            emissive="#1a4a8a"
            emissiveIntensity={0.5}
            metalness={0}
            roughness={0.1}
          />
        </mesh>
        {/* Code lines on screen */}
        {[-0.3, -0.1, 0.1, 0.3].map((y, i) => (
          <mesh key={i} position={[-0.4 + (i % 2) * 0.2, y, 0.03]}>
            <boxGeometry args={[0.6 + Math.random() * 0.5, 0.03, 0.005]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? '#FFD54F' : i % 3 === 1 ? '#61DAFB' : '#4CAF50'}
              emissive={i % 3 === 0 ? '#FFD54F' : i % 3 === 1 ? '#61DAFB' : '#4CAF50'}
              emissiveIntensity={2}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

// Desk surface
function Desk({ position }) {
  return (
    <group position={position}>
      {/* Table top */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[6, 0.08, 3]} />
        <meshStandardMaterial color="#1a1205" metalness={0.1} roughness={0.8} />
      </mesh>
      {/* Table edge glow line */}
      <mesh position={[0, 0.045, -1.46]}>
        <boxGeometry args={[6, 0.01, 0.01]} />
        <meshStandardMaterial
          color="#FFD54F"
          emissive="#FFD54F"
          emissiveIntensity={3}
        />
      </mesh>
      {/* Desk legs */}
      {[[-2.5, -0.5, -1.2], [2.5, -0.5, -1.2], [-2.5, -0.5, 1.2], [2.5, -0.5, 1.2]].map((pos, i) => (
        <mesh key={i} position={pos}>
          <boxGeometry args={[0.08, 1.0, 0.08]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

// Monitor
function Monitor({ position }) {
  const screenRef = useRef();
  useFrame((state) => {
    if (!screenRef.current) return;
    const t = state.clock.elapsedTime;
    screenRef.current.material.emissiveIntensity = 0.3 + Math.sin(t * 2) * 0.1;
  });

  return (
    <group position={position}>
      {/* Monitor frame */}
      <mesh>
        <boxGeometry args={[2.2, 1.4, 0.06]} />
        <meshStandardMaterial color="#0d0d0d" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Screen */}
      <mesh ref={screenRef} position={[0, 0, 0.035]}>
        <boxGeometry args={[2.05, 1.25, 0.01]} />
        <meshStandardMaterial
          color="#020215"
          emissive="#0a1a4a"
          emissiveIntensity={0.3}
        />
      </mesh>
      {/* Code on monitor */}
      {[-0.4, -0.2, 0, 0.2, 0.4].map((y, i) => (
        <mesh key={i} position={[-0.5 + (i % 2) * 0.1, y, 0.045]}>
          <boxGeometry args={[0.8 + (i * 0.1) % 0.6, 0.025, 0.002]} />
          <meshStandardMaterial
            color={i % 4 === 0 ? '#FFD54F' : i % 4 === 1 ? '#61DAFB' : i % 4 === 2 ? '#FF79C6' : '#50FA7B'}
            emissive={i % 4 === 0 ? '#FFD54F' : i % 4 === 1 ? '#61DAFB' : i % 4 === 2 ? '#FF79C6' : '#50FA7B'}
            emissiveIntensity={3}
          />
        </mesh>
      ))}
      {/* Stand */}
      <mesh position={[0, -0.85, 0]}>
        <boxGeometry args={[0.1, 0.3, 0.06]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
      </mesh>
      <mesh position={[0, -1.05, 0]}>
        <boxGeometry args={[0.7, 0.04, 0.3]} />
        <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

// Floating particles in 3D
function FloatingParticles() {
  const pointsRef = useRef();
  const count = 200;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    pointsRef.current.rotation.x = state.clock.elapsedTime * 0.01;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        color="#FFD54F"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Energy orb
function EnergyOrb({ position }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(t * 1.2) * 0.15;
    ref.current.rotation.y = t * 0.5;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <Sphere ref={ref} position={position} args={[0.2, 32, 32]}>
        <MeshDistortMaterial
          color="#FFD54F"
          emissive="#FF8F00"
          emissiveIntensity={1}
          distort={0.4}
          speed={3}
          transparent
          opacity={0.8}
        />
      </Sphere>
    </Float>
  );
}

// Full 3D scene
function WorkspaceScene({ mouseX, mouseY }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    // Smooth camera follow mouse
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      mouseX * 0.15,
      0.03
    );
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      mouseY * 0.08,
      0.03
    );
  });

  return (
    <group ref={groupRef}>
      {/* Ambient & directional lights */}
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 5, 3]} intensity={2} color="#FFD54F" />
      <pointLight position={[-3, 2, 1]} intensity={1} color="#4488FF" />
      <pointLight position={[3, 2, 1]} intensity={0.8} color="#FF4488" />
      <spotLight
        position={[0, 8, 4]}
        angle={0.3}
        intensity={3}
        color="#FFD54F"
        castShadow
      />

      {/* Stars background */}
      <Stars radius={50} depth={50} count={800} factor={3} saturation={0} fade speed={0.5} />

      {/* Workspace */}
      <Desk position={[0, -1.5, 0]} />
      <Laptop position={[-0.8, -1.1, 0.3]} />
      <Monitor position={[0.8, -0.5, -0.8]} />

      {/* Hologram rings */}
      <HologramRing position={[-2.5, 0.5, -1]} rotation={[0, 0, 0]} radius={0.5} color="#FFD54F" speed={0.008} />
      <HologramRing position={[-2.5, 0.5, -1]} rotation={[0.5, 0, 0]} radius={0.7} color="#FFD54F" speed={0.005} />
      <HologramRing position={[2.2, 0.8, -1.2]} rotation={[0, 0, 0]} radius={0.4} color="#4488FF" speed={0.01} />
      <HologramRing position={[2.2, 0.8, -1.2]} rotation={[0.8, 0, 0]} radius={0.6} color="#4488FF" speed={0.007} />

      {/* Energy orbs */}
      <EnergyOrb position={[-1.8, 1.0, 0]} />
      <EnergyOrb position={[1.8, 0.8, 0.5]} />

      {/* Floating particles */}
      <FloatingParticles />

      {/* Floor grid glow */}
      <mesh position={[0, -2.5, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[20, 20, 20, 20]} />
        <meshStandardMaterial
          color="#050505"
          wireframe
          transparent
          opacity={0.15}
          emissive="#FFD54F"
          emissiveIntensity={0.3}
        />
      </mesh>
    </group>
  );
}

export default function Scene3D({ mouseX = 0, mouseY = 0 }) {
  return (
    <Canvas
      camera={{ position: [0, 1.5, 6], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
      style={{ background: 'transparent' }}
    >
      <Suspense fallback={null}>
        <WorkspaceScene mouseX={mouseX} mouseY={mouseY} />
      </Suspense>
    </Canvas>
  );
}
