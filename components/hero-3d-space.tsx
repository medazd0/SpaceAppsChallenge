"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Sphere } from "@react-three/drei"
import { useRef } from "react"
import * as THREE from "three"

function Earth() {
  const meshRef = useRef<THREE.Mesh>(null)

  return (
    <group position={[0, -2, -3]}>
      <Sphere args={[2, 64, 64]} ref={meshRef}>
        <meshStandardMaterial
          color="#4a9eff"
          roughness={0.7}
          metalness={0.2}
          emissive="#1e40af"
          emissiveIntensity={0.2}
        />
      </Sphere>
      {/* Atmosphere glow */}
      <Sphere args={[2.1, 64, 64]}>
        <meshBasicMaterial color="#4a9eff" transparent opacity={0.1} side={THREE.BackSide} />
      </Sphere>
    </group>
  )
}

function Venus() {
  const meshRef = useRef<THREE.Mesh>(null)

  return (
    <group position={[-6, 0, -2]}>
      <Sphere args={[1.2, 32, 32]} ref={meshRef}>
        <meshStandardMaterial
          color="#8fbc8f"
          roughness={0.8}
          metalness={0.1}
          emissive="#6b8e23"
          emissiveIntensity={0.3}
        />
      </Sphere>
      {/* Atmosphere */}
      <Sphere args={[1.25, 32, 32]}>
        <meshBasicMaterial color="#8fbc8f" transparent opacity={0.15} side={THREE.BackSide} />
      </Sphere>
    </group>
  )
}

function Mars() {
  const meshRef = useRef<THREE.Mesh>(null)

  return (
    <group position={[6, 0, -2]}>
      <Sphere args={[1, 32, 32]} ref={meshRef}>
        <meshStandardMaterial
          color="#cd5c5c"
          roughness={0.9}
          metalness={0.1}
          emissive="#8b0000"
          emissiveIntensity={0.2}
        />
      </Sphere>
    </group>
  )
}

function Stars() {
  const count = 1000
  const positions = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 50
    positions[i * 3 + 1] = (Math.random() - 0.5) * 50
    positions[i * 3 + 2] = (Math.random() - 0.5) * 50
  }

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#ffffff" transparent opacity={0.8} />
    </points>
  )
}

export function Hero3DSpace() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4a9eff" />

        <Stars />
        <Earth />
        <Venus />
        <Mars />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.3}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  )
}
