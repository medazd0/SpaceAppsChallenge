"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, PerspectiveCamera, Environment, Float, Sphere, Box } from "@react-three/drei"
import { Suspense } from "react"
import * as THREE from "three"

interface Quiz3DProps {
  domain: string
  questionIndex: number
}

// Human figure for microgravity questions
function HumanFigure() {
  return (
    <group>
      {/* Head */}
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <Sphere args={[0.3, 32, 32]} position={[0, 1.5, 0]}>
          <meshStandardMaterial color="#ffdbac" />
        </Sphere>
      </Float>

      {/* Body */}
      <Box args={[0.5, 0.8, 0.3]} position={[0, 0.8, 0]}>
        <meshStandardMaterial color="#4a90e2" />
      </Box>

      {/* Arms */}
      <Box args={[0.15, 0.6, 0.15]} position={[-0.4, 0.8, 0]} rotation={[0, 0, 0.3]}>
        <meshStandardMaterial color="#ffdbac" />
      </Box>
      <Box args={[0.15, 0.6, 0.15]} position={[0.4, 0.8, 0]} rotation={[0, 0, -0.3]}>
        <meshStandardMaterial color="#ffdbac" />
      </Box>

      {/* Legs */}
      <Box args={[0.2, 0.7, 0.2]} position={[-0.15, 0.05, 0]}>
        <meshStandardMaterial color="#2c3e50" />
      </Box>
      <Box args={[0.2, 0.7, 0.2]} position={[0.15, 0.05, 0]}>
        <meshStandardMaterial color="#2c3e50" />
      </Box>

      {/* Earth below */}
      <Sphere args={[0.8, 32, 32]} position={[0, -1.5, 0]}>
        <meshStandardMaterial color="#4a9eff" roughness={0.3} metalness={0.5} />
      </Sphere>
    </group>
  )
}

// DNA Helix for radiation and gene expression
function DNAHelix() {
  const helixPoints = []
  for (let i = 0; i < 100; i++) {
    const angle = (i / 100) * Math.PI * 4
    const x = Math.cos(angle) * 0.5
    const y = (i / 100) * 3 - 1.5
    const z = Math.sin(angle) * 0.5
    helixPoints.push(new THREE.Vector3(x, y, z))
  }

  return (
    <group>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.3}>
        {helixPoints.map((point, i) => (
          <Sphere key={i} args={[0.08, 16, 16]} position={[point.x, point.y, point.z]}>
            <meshStandardMaterial
              color={i % 2 === 0 ? "#e74c3c" : "#3498db"}
              emissive={i % 2 === 0 ? "#e74c3c" : "#3498db"}
              emissiveIntensity={0.3}
            />
          </Sphere>
        ))}
      </Float>

      {/* Radiation particles */}
      {[...Array(10)].map((_, i) => (
        <Float key={`particle-${i}`} speed={3 + i * 0.5} rotationIntensity={1} floatIntensity={2}>
          <Sphere args={[0.05, 8, 8]} position={[Math.random() * 2 - 1, Math.random() * 2 - 1, Math.random() * 2 - 1]}>
            <meshStandardMaterial color="#f39c12" emissive="#f39c12" emissiveIntensity={0.8} />
          </Sphere>
        </Float>
      ))}
    </group>
  )
}

// Plant for plant questions
function SpacePlant() {
  return (
    <group>
      <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Pot */}
        <mesh position={[0, -0.5, 0]}>
          <cylinderGeometry args={[0.4, 0.3, 0.5, 32]} />
          <meshStandardMaterial color="#8b4513" />
        </mesh>

        {/* Soil */}
        <mesh position={[0, -0.3, 0]}>
          <cylinderGeometry args={[0.38, 0.38, 0.1, 32]} />
          <meshStandardMaterial color="#654321" />
        </mesh>

        {/* Stem */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.05, 0.08, 1.2, 16]} />
          <meshStandardMaterial color="#2ecc71" />
        </mesh>

        {/* Leaves */}
        {[0, 1, 2, 3].map((i) => (
          <mesh
            key={i}
            position={[Math.cos(i * 1.5) * 0.3, 0.2 + i * 0.2, Math.sin(i * 1.5) * 0.3]}
            rotation={[0, i * 1.5, Math.PI / 4]}
          >
            <boxGeometry args={[0.4, 0.02, 0.2]} />
            <meshStandardMaterial color="#27ae60" />
          </mesh>
        ))}

        {/* Flower */}
        <Sphere args={[0.15, 16, 16]} position={[0, 1, 0]}>
          <meshStandardMaterial color="#e74c3c" />
        </Sphere>
      </Float>

      {/* Floating water droplets */}
      {[...Array(8)].map((_, i) => (
        <Float key={`drop-${i}`} speed={2 + i * 0.3} rotationIntensity={0.5} floatIntensity={1}>
          <Sphere
            args={[0.08, 16, 16]}
            position={[Math.random() * 1.5 - 0.75, Math.random() * 1.5, Math.random() * 1.5 - 0.75]}
          >
            <meshStandardMaterial color="#3498db" transparent opacity={0.6} />
          </Sphere>
        </Float>
      ))}
    </group>
  )
}

// Bacteria for microbiome questions
function Bacteria() {
  return (
    <group>
      {[...Array(15)].map((_, i) => {
        const colors = ["#e74c3c", "#3498db", "#2ecc71", "#f39c12", "#9b59b6"]
        const color = colors[i % colors.length]
        return (
          <Float key={i} speed={1 + i * 0.2} rotationIntensity={0.5} floatIntensity={1}>
            <group position={[Math.random() * 3 - 1.5, Math.random() * 3 - 1.5, Math.random() * 3 - 1.5]}>
              {/* Bacteria body */}
              <mesh>
                <capsuleGeometry args={[0.15, 0.3, 8, 16]} />
                <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
              </mesh>

              {/* Flagella */}
              {[...Array(3)].map((_, j) => (
                <mesh key={j} position={[0, 0, 0]} rotation={[0, (j * Math.PI * 2) / 3, Math.PI / 2]}>
                  <cylinderGeometry args={[0.02, 0.02, 0.5, 8]} />
                  <meshStandardMaterial color={color} transparent opacity={0.6} />
                </mesh>
              ))}
            </group>
          </Float>
        )
      })}

      {/* Spacecraft surface */}
      <mesh position={[0, -2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4, 4]} />
        <meshStandardMaterial color="#34495e" roughness={0.8} metalness={0.3} />
      </mesh>
    </group>
  )
}

// Cell with nucleus for gene expression
function Cell() {
  return (
    <group>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
        {/* Cell membrane */}
        <Sphere args={[1, 32, 32]}>
          <meshStandardMaterial color="#e8f4f8" transparent opacity={0.3} />
        </Sphere>

        {/* Nucleus */}
        <Sphere args={[0.4, 32, 32]} position={[0, 0, 0]}>
          <meshStandardMaterial color="#8e44ad" />
        </Sphere>

        {/* DNA inside nucleus */}
        <group scale={0.3}>
          <DNAHelix />
        </group>

        {/* Mitochondria */}
        {[...Array(5)].map((_, i) => (
          <Float key={i} speed={2 + i * 0.3} rotationIntensity={0.5} floatIntensity={0.8}>
            <mesh position={[Math.cos(i * 1.2) * 0.6, Math.sin(i * 1.2) * 0.6, Math.sin(i * 0.8) * 0.6]}>
              <capsuleGeometry args={[0.08, 0.15, 8, 16]} />
              <meshStandardMaterial color="#e74c3c" />
            </mesh>
          </Float>
        ))}

        {/* Ribosomes */}
        {[...Array(12)].map((_, i) => (
          <Sphere
            key={`ribo-${i}`}
            args={[0.05, 8, 8]}
            position={[Math.random() * 1.6 - 0.8, Math.random() * 1.6 - 0.8, Math.random() * 1.6 - 0.8]}
          >
            <meshStandardMaterial color="#3498db" />
          </Sphere>
        ))}
      </Float>
    </group>
  )
}

function Scene({ domain, questionIndex }: Quiz3DProps) {
  let content

  switch (domain) {
    case "microgravity":
      content = <HumanFigure />
      break
    case "radiation":
      content = <DNAHelix />
      break
    case "gene-expression":
      content = <Cell />
      break
    case "plants":
      content = <SpacePlant />
      break
    case "microbiome":
      content = <Bacteria />
      break
    default:
      content = <HumanFigure />
  }

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5]} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={2} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <pointLight position={[-10, -10, -5]} intensity={0.5} color="#a78bfa" />
      <Environment preset="night" />
      {content}
    </>
  )
}

export function Quiz3DIllustration({ domain, questionIndex }: Quiz3DProps) {
  return (
    <div className="w-full h-64 rounded-lg overflow-hidden bg-gradient-to-b from-space-dark to-space-purple/20 border border-space-purple/30">
      <Canvas>
        <Suspense fallback={null}>
          <Scene domain={domain} questionIndex={questionIndex} />
        </Suspense>
      </Canvas>
    </div>
  )
}
