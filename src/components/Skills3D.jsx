
import { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  OrbitControls,
  Stars,
  Float,
  Html
} from '@react-three/drei'

import { skillGroups } from './skillsData'
import { useSceneQuality } from './useSceneQuality'

/* Central Energy Core */

function EnergyCore() {

  const coreRef = useRef()

  useFrame((_, delta) => {

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.4
      coreRef.current.rotation.x += delta * 0.15
    }

  })

  return (

    <Float
      speed={2}
      rotationIntensity={0.2}
      floatIntensity={0.3}
    >

      <group ref={coreRef}>

        <mesh>
          <icosahedronGeometry args={[0.7, 2]} />

          <meshStandardMaterial
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={1.5}
            metalness={0.5}
            roughness={0.3}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[0.85, 1]} />

          <meshBasicMaterial
            color="#00d9ff"
            wireframe
            transparent
            opacity={0.5}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.05, 0.015, 12, 64]} />
          <meshBasicMaterial color="#915eff" />
        </mesh>

        <mesh rotation={[0.5, 0.5, 0.5]}>
          <torusGeometry args={[1.15, 0.012, 12, 64]} />
          <meshBasicMaterial color="#00d9ff" />
        </mesh>

      </group>

    </Float>

  )

}

/* Individual Skill Planet */

function SkillPlanet({
  group,
  index,
  selected,
  onSelect
}) {

  const orbitRef = useRef()
  const planetRef = useRef()
  const [hovered, setHovered] = useState(false)

  const radius = 1.8 + index * 0.35
  const angle = index * Math.PI / 3
  const speed = 0.16 + index * 0.025

  useFrame((_, delta) => {

    if (orbitRef.current && !hovered) {
      orbitRef.current.rotation.y += delta * speed
    }

    if (planetRef.current) {
      planetRef.current.rotation.y += delta * 0.5
    }

  })

  return (

    <group rotation={[0.15 + index * 0.08, 0, 0.1]}>

      {/* Orbit Path */}

      <mesh rotation={[Math.PI / 2, 0, 0]}>

        <torusGeometry args={[radius, 0.008, 8, 64]} />

        <meshBasicMaterial
          color={group.color}
          transparent
          opacity={selected ? 0.65 : 0.2}
        />

      </mesh>

      {/* Rotating Planet */}

      <group ref={orbitRef} rotation={[0, angle, 0]}>

        <group position={[radius, 0, 0]}>

          <mesh
            ref={planetRef}
            scale={hovered || selected ? 1.2 : 1}
            onClick={(event) => {
              event.stopPropagation()
              onSelect(index)
            }}
            onPointerOver={(event) => {
              event.stopPropagation()
              setHovered(true)
            }}
            onPointerOut={() => {
              setHovered(false)
            }}
          >

            <sphereGeometry args={[0.3, 24, 24]} />

            <meshStandardMaterial
              color={group.color}
              emissive={group.color}
              emissiveIntensity={selected ? 1.2 : 0.45}
              metalness={0.4}
              roughness={0.35}
            />

          </mesh>

          {/* Planet Outer Ring */}

          <mesh rotation={[Math.PI / 2.5, 0, 0]}>

            <torusGeometry args={[0.43, 0.012, 12, 64]} />

            <meshBasicMaterial
              color={group.color}
              transparent
              opacity={selected ? 1 : 0.45}
            />

          </mesh>

          {/* Planet Name */}

          <Html
            position={[0, -0.52, 0]}
            center
            distanceFactor={9}
            style={{ pointerEvents: 'none' }}
          >

            <div
              className="planet-label"
              style={{
                color: group.color,
                borderColor: group.color
              }}
            >
              {group.short}
            </div>

          </Html>

        </group>

      </group>

    </group>

  )

}

/* Main 3D Scene */

export default function Skills3D({
  selected,
  onSelect
}) {

  const { ref, active, compact } = useSceneQuality()
  return (
    <div ref={ref} style={{ width: '100%', height: '100%' }}>
    <Canvas
      frameloop={active ? 'always' : 'never'}
      camera={{
        position: [0, 6.5, 10],
        fov: 45
      }}
      dpr={[1, compact ? 1 : 1.5]}
      gl={{
        antialias: true,
        alpha: true
      }}
    >

      <ambientLight intensity={1.3} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={2.5}
      />

      <pointLight
        position={[0, 2, 0]}
        color="#00d9ff"
        intensity={10}
      />

      <pointLight
        position={[-5, 3, -5]}
        color="#915eff"
        intensity={15}
      />

      <Stars
        radius={30}
        depth={20}
        count={compact ? 220 : 450}
        factor={2}
        saturation={0}
        fade
        speed={0.5}
      />

      <EnergyCore />

      {skillGroups.map((group, index) => (

        <SkillPlanet
          key={group.name}
          group={group}
          index={index}
          selected={selected === index}
          onSelect={onSelect}
        />

      ))}

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        enableDamping
        rotateSpeed={0.5}
      />

    </Canvas>
    </div>

  )

}
