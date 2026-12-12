"use client"

import { useMemo, useRef } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Float, QuadraticBezierLine, RoundedBox } from "@react-three/drei"
import * as THREE from "three"

const ACCENT = "#e4643a"
const CARD = "#181818"
const LINE = "#3a3a3a"
const HEADER = "#5c5c5c"

type Vec3 = [number, number, number]

const SOURCE_DOCS: { position: Vec3; rotation: Vec3; lines: number[]; highlights: number[] }[] = [
  { position: [-3.3, 0.75, -0.6], rotation: [0.05, 0.45, 0.06], lines: [1.1, 0.9, 1.05, 0.7, 1.0, 0.85, 0.95, 0.6], highlights: [2, 5] },
  { position: [-2.5, -0.45, 0.3], rotation: [-0.04, 0.35, -0.05], lines: [0.95, 1.1, 0.8, 1.05, 0.6, 1.0, 0.9, 0.75], highlights: [1, 4, 6] },
  { position: [-3.7, -1.05, -1.4], rotation: [0.08, 0.55, 0.02], lines: [1.0, 0.75, 1.1, 0.9, 1.05, 0.7, 0.95, 0.85], highlights: [3] },
]

const BRIEF_POSITION: Vec3 = [2.9, 0.05, 0.1]

function DocumentCard({
  position,
  rotation,
  lines,
  highlights,
  variant = "source",
}: {
  position: Vec3
  rotation: Vec3
  lines: number[]
  highlights: number[]
  variant?: "source" | "brief"
}) {
  const materials = useRef<(THREE.MeshStandardMaterial | null)[]>([])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    materials.current.forEach((material, i) => {
      if (material) material.emissiveIntensity = 0.7 + Math.sin(t * 2.2 + i * 1.3 + position[0]) * 0.45
    })
  })

  const isBrief = variant === "brief"

  return (
    <Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.5}>
      <group position={position} rotation={rotation}>
        <RoundedBox args={[1.45, 1.85, 0.04]} radius={0.06} smoothness={4}>
          <meshStandardMaterial color={CARD} roughness={0.55} metalness={0.15} />
        </RoundedBox>
        <mesh position={[0, 0, -0.025]}>
          <planeGeometry args={[1.5, 1.9]} />
          <meshBasicMaterial color={isBrief ? ACCENT : "#2a2a2a"} transparent opacity={isBrief ? 0.35 : 0.6} />
        </mesh>
        <mesh position={[-0.27, 0.7, 0.025]}>
          <planeGeometry args={[0.68, 0.08]} />
          <meshBasicMaterial color={isBrief ? ACCENT : HEADER} />
        </mesh>
        {lines.map((width, i) => {
          const y = 0.5 - i * 0.145
          const highlightIndex = highlights.indexOf(i)
          const isSectionHeader = isBrief && i % 3 === 0
          const indent = isBrief && !isSectionHeader ? 0.12 : 0
          const w = isSectionHeader ? width * 0.55 : width - indent
          return (
            <group key={i}>
              {isBrief && !isSectionHeader && (
                <mesh position={[-0.58, y, 0.025]}>
                  <circleGeometry args={[0.022, 12]} />
                  <meshBasicMaterial color="#8a8a8a" />
                </mesh>
              )}
              <mesh position={[-0.62 + indent + w / 2, y, 0.025]}>
                <planeGeometry args={[w, isSectionHeader ? 0.06 : 0.045]} />
                {highlightIndex >= 0 ? (
                  <meshStandardMaterial
                    ref={(m) => {
                      materials.current[highlightIndex] = m
                    }}
                    color={ACCENT}
                    emissive={ACCENT}
                    emissiveIntensity={0.8}
                    toneMapped={false}
                  />
                ) : (
                  <meshBasicMaterial color={isSectionHeader ? "#9a9a9a" : LINE} />
                )}
              </mesh>
            </group>
          )
        })}
      </group>
    </Float>
  )
}

function AICore() {
  const outer = useRef<THREE.Mesh>(null)
  const inner = useRef<THREE.Mesh>(null)
  const ringA = useRef<THREE.Mesh>(null)
  const ringB = useRef<THREE.Mesh>(null)

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime()
    if (outer.current) {
      outer.current.rotation.y += delta * 0.35
      outer.current.rotation.x += delta * 0.12
    }
    if (inner.current) {
      inner.current.rotation.y -= delta * 0.6
      const s = 1 + Math.sin(t * 2.4) * 0.08
      inner.current.scale.setScalar(s)
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.45
    if (ringB.current) ringB.current.rotation.z -= delta * 0.3
  })

  return (
    <group>
      <mesh ref={outer}>
        <icosahedronGeometry args={[0.6, 1]} />
        <meshBasicMaterial color={ACCENT} wireframe transparent opacity={0.5} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.28, 0]} />
        <meshStandardMaterial color={ACCENT} emissive={ACCENT} emissiveIntensity={1.6} toneMapped={false} flatShading />
      </mesh>
      <mesh ref={ringA} rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[0.95, 0.006, 8, 120]} />
        <meshBasicMaterial color="#8a8a8a" transparent opacity={0.45} />
      </mesh>
      <mesh ref={ringB} rotation={[Math.PI / 1.8, -0.4, 0]}>
        <torusGeometry args={[1.15, 0.004, 8, 120]} />
        <meshBasicMaterial color={ACCENT} transparent opacity={0.3} />
      </mesh>
      <pointLight color={ACCENT} intensity={8} distance={7} />
    </group>
  )
}

const PARTICLE_COUNT = 140

function DataParticles() {
  const pointsRef = useRef<THREE.Points>(null)

  const { curvesIn, curveOut, seeds, positions, colors } = useMemo(() => {
    const core = new THREE.Vector3(0, 0, 0)
    const curvesIn = SOURCE_DOCS.map((doc, i) => {
      const start = new THREE.Vector3(...doc.position).add(new THREE.Vector3(0.7, 0, 0))
      const control = new THREE.Vector3(start.x / 2, start.y + (i - 1) * 0.6 + 0.8, 0.4)
      return new THREE.QuadraticBezierCurve3(start, control, core)
    })
    const briefStart = new THREE.Vector3(...BRIEF_POSITION).add(new THREE.Vector3(-0.72, 0, 0))
    const curveOut = new THREE.QuadraticBezierCurve3(core, new THREE.Vector3(1.4, 0.7, 0.4), briefStart)
    const seeds = Array.from({ length: PARTICLE_COUNT }, () => ({
      source: Math.floor(Math.random() * SOURCE_DOCS.length),
      offset: Math.random() * 2,
      speed: 0.18 + Math.random() * 0.16,
      jitter: (Math.random() - 0.5) * 0.12,
    }))
    return {
      curvesIn,
      curveOut,
      seeds,
      positions: new Float32Array(PARTICLE_COUNT * 3),
      colors: new Float32Array(PARTICLE_COUNT * 3),
    }
  }, [])

  const point = useMemo(() => new THREE.Vector3(), [])
  const white = useMemo(() => new THREE.Color("#d4d4d4"), [])
  const accent = useMemo(() => new THREE.Color(ACCENT), [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    seeds.forEach((seed, i) => {
      const progress = (seed.offset + t * seed.speed) % 2
      if (progress < 1) {
        curvesIn[seed.source].getPoint(progress, point)
        colors.set([white.r, white.g, white.b], i * 3)
      } else {
        curveOut.getPoint(progress - 1, point)
        colors.set([accent.r, accent.g, accent.b], i * 3)
      }
      positions[i * 3] = point.x
      positions[i * 3 + 1] = point.y + seed.jitter
      positions[i * 3 + 2] = point.z + seed.jitter
    })
    const geometry = pointsRef.current?.geometry
    if (geometry) {
      geometry.attributes.position.needsUpdate = true
      geometry.attributes.color.needsUpdate = true
    }
  })

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} vertexColors transparent opacity={0.95} sizeAttenuation depthWrite={false} />
    </points>
  )
}

function ConnectionLines() {
  return (
    <>
      {SOURCE_DOCS.map((doc, i) => (
        <QuadraticBezierLine
          key={i}
          start={[doc.position[0] + 0.7, doc.position[1], doc.position[2]]}
          end={[0, 0, 0]}
          mid={[doc.position[0] / 2, doc.position[1] + (i - 1) * 0.6 + 0.8, 0.4]}
          color="#3a3a3a"
          lineWidth={1}
          transparent
          opacity={0.7}
        />
      ))}
      <QuadraticBezierLine
        start={[0, 0, 0]}
        end={[BRIEF_POSITION[0] - 0.72, BRIEF_POSITION[1], BRIEF_POSITION[2]]}
        mid={[1.4, 0.7, 0.4]}
        color={ACCENT}
        lineWidth={1}
        transparent
        opacity={0.45}
      />
    </>
  )
}

function Scene() {
  const group = useRef<THREE.Group>(null)
  const { viewport } = useThree()
  const scale = Math.min(1, viewport.width / 9.2)

  useFrame(({ pointer }) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.18, 0.05)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.08, 0.05)
  })

  return (
    <group ref={group} scale={scale}>
      {SOURCE_DOCS.map((doc, i) => (
        <DocumentCard key={i} {...doc} />
      ))}
      <AICore />
      <DataParticles />
      <ConnectionLines />
      <DocumentCard
        position={BRIEF_POSITION}
        rotation={[0, -0.4, 0]}
        lines={[1.1, 1.0, 0.85, 1.1, 0.95, 0.8, 1.1, 0.9, 1.0]}
        highlights={[1, 4, 7]}
        variant="brief"
      />
    </group>
  )
}

export default function HeroScene() {
  const prefersReducedMotion =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

  return (
    <Canvas
      camera={{ position: [0, 0, 6.2], fov: 40 }}
      dpr={[1, 1.75]}
      frameloop={prefersReducedMotion ? "demand" : "always"}
      gl={{ antialias: true, alpha: true }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={0.8} />
      <Scene />
    </Canvas>
  )
}
