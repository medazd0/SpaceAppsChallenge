"use client"

import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, Float, Sphere, Html } from "@react-three/drei"
import { useRef, useState } from "react"
import type * as THREE from "three"

interface Level {
  id: number
  title: string
  position: [number, number, number]
  color: string
  unlocked: boolean
  completed: boolean
  domain: string
}

interface SpaceMapProps {
  onLevelClick: (levelId: number) => void
  levels: Level[]
}

function GalaxyPlanet({
  position,
  unlocked,
  completed,
  onClick,
  title,
}: {
  position: [number, number, number]
  unlocked: boolean
  completed: boolean
  onClick: () => void
  title: string
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  return (
    <Float speed={2} rotationIntensity={0.8} floatIntensity={0.5}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[1.2, 32, 32]}
          onClick={unlocked ? onClick : undefined}
          onPointerOver={() => unlocked && setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.15 : 1}
        >
          <meshStandardMaterial
            color={unlocked ? "#ff66ff" : "#666666"}
            emissive={unlocked ? "#cc44ff" : "#333333"}
            emissiveIntensity={hovered ? 1.2 : 0.6}
            roughness={0.2}
            metalness={0.8}
            opacity={unlocked ? 1 : 0.5}
            transparent={!unlocked}
          />
        </Sphere>

        {/* Swirl effect */}
        {unlocked && (
          <Sphere args={[1.4, 32, 32]}>
            <meshBasicMaterial color="#ff88ff" wireframe opacity={0.3} transparent />
          </Sphere>
        )}

        {completed && (
          <Sphere args={[1.5, 32, 32]}>
            <meshBasicMaterial color="#FFD700" wireframe opacity={0.4} transparent />
          </Sphere>
        )}

        {!unlocked && (
          <Html center distanceFactor={8}>
            <div className="text-white text-xs bg-black/50 px-2 py-1 rounded">🔒</div>
          </Html>
        )}

        {hovered && (
          <Html center distanceFactor={10}>
            <div className="text-white text-sm bg-black/80 px-3 py-2 rounded-lg backdrop-blur-sm whitespace-nowrap">
              {title}
            </div>
          </Html>
        )}
      </group>
    </Float>
  )
}

function PurpleSwirlPlanet({
  position,
  unlocked,
  completed,
  onClick,
  title,
  hasRing = false,
}: {
  position: [number, number, number]
  unlocked: boolean
  completed: boolean
  onClick: () => void
  title: string
  hasRing?: boolean
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[1.5, 32, 32]}
          onClick={unlocked ? onClick : undefined}
          onPointerOver={() => unlocked && setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.1 : 1}
        >
          <meshStandardMaterial
            color={unlocked ? "#aa66ff" : "#666666"}
            emissive={unlocked ? "#8844ff" : "#333333"}
            emissiveIntensity={hovered ? 1 : 0.5}
            roughness={0.3}
            metalness={0.7}
            opacity={unlocked ? 1 : 0.5}
            transparent={!unlocked}
          />
        </Sphere>

        {/* Ring */}
        {hasRing && unlocked && (
          <mesh rotation={[Math.PI / 2.5, 0, 0]}>
            <torusGeometry args={[2, 0.15, 16, 100]} />
            <meshStandardMaterial
              color="#ffaaff"
              emissive="#ff88ff"
              emissiveIntensity={0.5}
              transparent
              opacity={0.6}
            />
          </mesh>
        )}

        {completed && (
          <Sphere args={[1.8, 32, 32]}>
            <meshBasicMaterial color="#FFD700" wireframe opacity={0.4} transparent />
          </Sphere>
        )}

        {!unlocked && (
          <Html center distanceFactor={8}>
            <div className="text-white text-xs bg-black/50 px-2 py-1 rounded">🔒</div>
          </Html>
        )}

        {hovered && (
          <Html center distanceFactor={10}>
            <div className="text-white text-sm bg-black/80 px-3 py-2 rounded-lg backdrop-blur-sm whitespace-nowrap">
              {title}
            </div>
          </Html>
        )}
      </group>
    </Float>
  )
}

function EarthPlanet({
  position,
  unlocked,
  completed,
  onClick,
  title,
}: {
  position: [number, number, number]
  unlocked: boolean
  completed: boolean
  onClick: () => void
  title: string
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.4}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[1, 32, 32]}
          onClick={unlocked ? onClick : undefined}
          onPointerOver={() => unlocked && setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.15 : 1}
        >
          <meshStandardMaterial
            color={unlocked ? "#4488ff" : "#666666"}
            emissive={unlocked ? "#2266dd" : "#333333"}
            emissiveIntensity={hovered ? 0.8 : 0.4}
            roughness={0.4}
            metalness={0.5}
            opacity={unlocked ? 1 : 0.5}
            transparent={!unlocked}
          />
        </Sphere>

        {completed && (
          <Sphere args={[1.3, 32, 32]}>
            <meshBasicMaterial color="#FFD700" wireframe opacity={0.4} transparent />
          </Sphere>
        )}

        {!unlocked && (
          <Html center distanceFactor={8}>
            <div className="text-white text-xs bg-black/50 px-2 py-1 rounded">🔒</div>
          </Html>
        )}

        {hovered && (
          <Html center distanceFactor={10}>
            <div className="text-white text-sm bg-black/80 px-3 py-2 rounded-lg backdrop-blur-sm whitespace-nowrap">
              {title}
            </div>
          </Html>
        )}
      </group>
    </Float>
  )
}

function SaturnPlanet({
  position,
  unlocked,
  completed,
  onClick,
  title,
}: {
  position: [number, number, number]
  unlocked: boolean
  completed: boolean
  onClick: () => void
  title: string
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.5}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[0.9, 32, 32]}
          onClick={unlocked ? onClick : undefined}
          onPointerOver={() => unlocked && setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.15 : 1}
        >
          <meshStandardMaterial
            color={unlocked ? "#ffcc66" : "#666666"}
            emissive={unlocked ? "#ffaa44" : "#333333"}
            emissiveIntensity={hovered ? 0.8 : 0.4}
            roughness={0.3}
            metalness={0.6}
            opacity={unlocked ? 1 : 0.5}
            transparent={!unlocked}
          />
        </Sphere>

        {/* Saturn rings */}
        {unlocked && (
          <mesh rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1.5, 0.2, 16, 100]} />
            <meshStandardMaterial
              color="#ffdd88"
              emissive="#ffbb66"
              emissiveIntensity={0.4}
              transparent
              opacity={0.7}
            />
          </mesh>
        )}

        {completed && (
          <Sphere args={[1.2, 32, 32]}>
            <meshBasicMaterial color="#FFD700" wireframe opacity={0.4} transparent />
          </Sphere>
        )}

        {!unlocked && (
          <Html center distanceFactor={8}>
            <div className="text-white text-xs bg-black/50 px-2 py-1 rounded">🔒</div>
          </Html>
        )}

        {hovered && (
          <Html center distanceFactor={10}>
            <div className="text-white text-sm bg-black/80 px-3 py-2 rounded-lg backdrop-blur-sm whitespace-nowrap">
              {title}
            </div>
          </Html>
        )}
      </group>
    </Float>
  )
}

function SunPlanet({
  position,
  unlocked,
  completed,
  onClick,
  title,
}: {
  position: [number, number, number]
  unlocked: boolean
  completed: boolean
  onClick: () => void
  title: string
}) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={0.6}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[1.3, 32, 32]}
          onClick={unlocked ? onClick : undefined}
          onPointerOver={() => unlocked && setHovered(true)}
          onPointerOut={() => setHovered(false)}
          scale={hovered ? 1.1 : 1}
        >
          <meshStandardMaterial
            color={unlocked ? "#ff8800" : "#666666"}
            emissive={unlocked ? "#ff6600" : "#333333"}
            emissiveIntensity={hovered ? 1.5 : 1}
            roughness={0.2}
            metalness={0.3}
            opacity={unlocked ? 1 : 0.5}
            transparent={!unlocked}
          />
        </Sphere>

        {/* Glow effect */}
        {unlocked && (
          <Sphere args={[1.6, 32, 32]}>
            <meshBasicMaterial color="#ffaa00" transparent opacity={0.2} />
          </Sphere>
        )}

        {completed && (
          <Sphere args={[1.8, 32, 32]}>
            <meshBasicMaterial color="#FFD700" wireframe opacity={0.4} transparent />
          </Sphere>
        )}

        {!unlocked && (
          <Html center distanceFactor={8}>
            <div className="text-white text-xs bg-black/50 px-2 py-1 rounded">🔒</div>
          </Html>
        )}

        {hovered && (
          <Html center distanceFactor={10}>
            <div className="text-white text-sm bg-black/80 px-3 py-2 rounded-lg backdrop-blur-sm whitespace-nowrap">
              {title}
            </div>
          </Html>
        )}
      </group>
    </Float>
  )
}

function HexagonalStone({ position, index }: { position: [number, number, number]; index: number }) {
  const vertices = []
  const radius = 0.25

  // Create hexagon vertices
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 3) * i
    vertices.push(Math.cos(angle) * radius, 0, Math.sin(angle) * radius)
  }

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.3}>
      <mesh position={position} rotation={[0, Math.random() * Math.PI, 0]}>
        <cylinderGeometry args={[radius, radius, 0.15, 6]} />
        <meshStandardMaterial
          color={`hsl(${280 + index * 5}, 75%, 65%)`}
          emissive={`hsl(${280 + index * 5}, 75%, 45%)`}
          emissiveIntensity={0.3}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>
    </Float>
  )
}

function Rocket({ position }: { position: [number, number, number] }) {
  return (
    <Float speed={3} rotationIntensity={0.3} floatIntensity={0.8}>
      <group position={position} rotation={[0, 0, 0]}>
        {/* Nose cone */}
        <mesh position={[0, 0.5, 0]}>
          <coneGeometry args={[0.25, 0.6, 8]} />
          <meshStandardMaterial color="#FF4444" emissive="#FF0000" emissiveIntensity={0.5} metalness={0.8} />
        </mesh>
        {/* Body */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.8, 8]} />
          <meshStandardMaterial color="#EEEEEE" metalness={0.9} roughness={0.1} />
        </mesh>
        {/* Window */}
        <mesh position={[0, 0.2, 0.26]}>
          <circleGeometry args={[0.1, 16]} />
          <meshStandardMaterial color="#4488ff" emissive="#2266ff" emissiveIntensity={0.8} />
        </mesh>
        {/* Fins */}
        <mesh position={[0.3, -0.3, 0]} rotation={[0, 0, Math.PI / 4]}>
          <boxGeometry args={[0.4, 0.05, 0.3]} />
          <meshStandardMaterial color="#FF4444" metalness={0.8} />
        </mesh>
        <mesh position={[-0.3, -0.3, 0]} rotation={[0, 0, -Math.PI / 4]}>
          <boxGeometry args={[0.4, 0.05, 0.3]} />
          <meshStandardMaterial color="#FF4444" metalness={0.8} />
        </mesh>
        {/* Flame */}
        <mesh position={[0, -0.6, 0]}>
          <coneGeometry args={[0.15, 0.4, 8]} />
          <meshStandardMaterial color="#FFD700" emissive="#FFA500" emissiveIntensity={1.5} />
        </mesh>
      </group>
    </Float>
  )
}

function Stars() {
  const count = 1500
  const positions = new Float32Array(count * 3)

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 60
    positions[i * 3 + 1] = (Math.random() - 0.5) * 60
    positions[i * 3 + 2] = (Math.random() - 0.5) * 60
  }

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.08} color="#ffffff" sizeAttenuation transparent opacity={0.9} />
    </points>
  )
}

export function SpaceMap3D({ onLevelClick, levels }: SpaceMapProps) {
  const pathStones: [number, number, number][] = []
  for (let i = 0; i < 50; i++) {
    const t = i / 50
    // Create S-curve: starts bottom-center, curves right, then left, then right again
    const x = Math.sin(t * Math.PI * 4) * 2.5
    const y = t * 16 - 4 // Vertical progression
    const z = Math.cos(t * Math.PI * 2) * 1.5
    pathStones.push([x, y, z])
  }

  const planetPositions = [
    { index: 8, type: "sun", offset: [0.5, 0, 0] as [number, number, number] },
    { index: 15, type: "earth", offset: [-0.8, 0, 0] as [number, number, number] },
    { index: 22, type: "saturn", offset: [1, 0, 0.5] as [number, number, number] },
    { index: 30, type: "purple-ring", offset: [-0.5, 0, 0] as [number, number, number] },
    { index: 42, type: "galaxy", offset: [0, 0, 0] as [number, number, number] },
  ]

  return (
    <div className="w-full h-screen">
      <Canvas camera={{ position: [0, 8, 14], fov: 60 }}>
        <color attach="background" args={["#1a0a2e"]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 15, 10]} intensity={1.5} color="#ffffff" />
        <pointLight position={[-10, 5, -10]} intensity={1} color="#aa66ff" />
        <pointLight position={[0, -5, 5]} intensity={0.8} color="#ff66ff" />

        <Stars />

        {/* Hexagonal path stones */}
        {pathStones.map((pos, i) => (
          <HexagonalStone key={i} position={pos} index={i} />
        ))}

        {/* Themed planets at specific positions */}
        {levels.map((level, index) => {
          const planetConfig = planetPositions[index % planetPositions.length]
          const basePos = pathStones[planetConfig.index]
          const position: [number, number, number] = [
            basePos[0] + planetConfig.offset[0],
            basePos[1] + planetConfig.offset[1],
            basePos[2] + planetConfig.offset[2],
          ]

          // Render different planet types based on configuration
          if (planetConfig.type === "galaxy") {
            return (
              <GalaxyPlanet
                key={level.id}
                position={position}
                unlocked={level.unlocked}
                completed={level.completed}
                onClick={() => onLevelClick(level.id)}
                title={level.title}
              />
            )
          } else if (planetConfig.type === "purple-ring") {
            return (
              <PurpleSwirlPlanet
                key={level.id}
                position={position}
                unlocked={level.unlocked}
                completed={level.completed}
                onClick={() => onLevelClick(level.id)}
                title={level.title}
                hasRing={true}
              />
            )
          } else if (planetConfig.type === "earth") {
            return (
              <EarthPlanet
                key={level.id}
                position={position}
                unlocked={level.unlocked}
                completed={level.completed}
                onClick={() => onLevelClick(level.id)}
                title={level.title}
              />
            )
          } else if (planetConfig.type === "saturn") {
            return (
              <SaturnPlanet
                key={level.id}
                position={position}
                unlocked={level.unlocked}
                completed={level.completed}
                onClick={() => onLevelClick(level.id)}
                title={level.title}
              />
            )
          } else {
            return (
              <SunPlanet
                key={level.id}
                position={position}
                unlocked={level.unlocked}
                completed={level.completed}
                onClick={() => onLevelClick(level.id)}
                title={level.title}
              />
            )
          }
        })}

        {/* Rocket at the starting position */}
        <Rocket position={[pathStones[0][0], pathStones[0][1] - 2, pathStones[0][2]]} />

        <OrbitControls
          enableZoom={true}
          enablePan={true}
          minDistance={8}
          maxDistance={25}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 4}
        />
        <Environment preset="night" />
      </Canvas>
    </div>
  )
}
