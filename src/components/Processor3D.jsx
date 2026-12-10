
import { useRef, useLayoutEffect } from 'react'
import { Object3D } from 'three'
import { useSceneQuality } from './useSceneQuality'
import { Canvas, useFrame } from '@react-three/fiber'
import {
  OrbitControls,
  Float,
  Stars,
  RoundedBox
} from '@react-three/drei'

const tiles = Array.from({ length: 16 }, (_, i) => [(i % 4 - 1.5) * 0.24, 0.44, (Math.floor(i / 4) - 1.5) * 0.24, 0])
const pins = Array.from({ length: 12 }, (_, i) => {
  const p = -1.1 + i * 0.2
  return [[p,-0.05,1.43,0],[p,-0.05,-1.43,0],[1.43,-0.05,p,Math.PI/2],[-1.43,-0.05,p,Math.PI/2]]
}).flat()
const traces = Array.from({ length: 8 }, (_, i) => {
  const a = i * Math.PI / 4
  return [0.8 * Math.sin(a), 0.3, 0.8 * Math.cos(a), a]
})
function Batch({ positions, size, material }) {
  const ref = useRef()
  useLayoutEffect(() => {
    const obj = new Object3D()
    positions.forEach(([x,y,z,angle], i) => {
      obj.position.set(x,y,z)
      obj.rotation.set(0,angle,0)
      obj.updateMatrix()
      ref.current.setMatrixAt(i,obj.matrix)
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.computeBoundingSphere()
  }, [positions])
  return <instancedMesh ref={ref} args={[undefined, undefined, positions.length]}>
    <boxGeometry args={size} />
    <meshStandardMaterial {...material} />
  </instancedMesh>
}
function RepeatedParts() {
  return <>
    <Batch positions={tiles} size={[0.18,0.04,0.18]} material={{color:'#06152e',metalness:0.8,roughness:0.3}} />
    <Batch positions={pins} size={[0.08,0.09,0.45]} material={{color:'#d4af37',metalness:0.9,roughness:0.25}} />
    <Batch positions={traces} size={[0.025,0.015,0.4]} material={{color:'#00d9ff',emissive:'#00d9ff',emissiveIntensity:1.5}} />
  </>
}

function Chip() {
  const chipRef = useRef()

  useFrame((state, delta) => {
    if (chipRef.current) {
      chipRef.current.rotation.y += delta * 0.25
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.15} floatIntensity={0.6}>

      <group ref={chipRef} rotation={[0.3, 0, 0.15]}>

        {/* Main chip body */}
        <RoundedBox
          args={[2.5, 0.35, 2.5]}
          radius={0.08}
          smoothness={4}
        >
          <meshStandardMaterial
            color="#10182e"
            metalness={0.8}
            roughness={0.3}
          />
        </RoundedBox>

        {/* Upper metallic plate */}
        <RoundedBox
          args={[2.1, 0.12, 2.1]}
          position={[0, 0.23, 0]}
          radius={0.04}
        >
          <meshStandardMaterial
            color="#263650"
            metalness={0.9}
            roughness={0.25}
          />
        </RoundedBox>

        {/* Glowing silicon core */}
        <RoundedBox
          args={[1.15, 0.15, 1.15]}
          position={[0, 0.35, 0]}
          radius={0.04}
        >
          <meshStandardMaterial
            color="#00d9ff"
            emissive="#00d9ff"
            emissiveIntensity={1.8}
            metalness={0.6}
            roughness={0.2}
          />
        </RoundedBox>

        <RepeatedParts />

      </group>

    </Float>
  )
}

function Rings() {
  const ringRef = useRef()

  useFrame((state, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.y += delta * 0.2
      ringRef.current.rotation.z += delta * 0.1
    }
  })

  return (
    <group ref={ringRef}>

      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.1, 0.012, 12, 64]} />
        <meshBasicMaterial color="#00d9ff" />
      </mesh>

      <mesh rotation={[Math.PI / 3, 0.5, 0]}>
        <torusGeometry args={[2.4, 0.012, 12, 64]} />
        <meshBasicMaterial color="#915eff" />
      </mesh>

      <mesh rotation={[0.5, Math.PI / 3, 0]}>
        <torusGeometry args={[2.65, 0.008, 12, 64]} />
        <meshBasicMaterial
          color="#00d9ff"
          transparent
          opacity={0.4}
        />
      </mesh>

    </group>
  )
}

export default function Processor3D() {
  const { ref, active, compact } = useSceneQuality()
  return (
    <div ref={ref} style={{ width: '100%', height: '100%' }}>
    <Canvas
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [4.5, 3.5, 5.5], fov: 45 }}
      dpr={[1, compact ? 1 : 1.5]}
      gl={{ antialias: true, alpha: true }}
    >

      <ambientLight intensity={1.2} />

      <directionalLight
        position={[5, 8, 5]}
        intensity={3}
      />

      <pointLight
        position={[-3, 2, 3]}
        color="#00d9ff"
        intensity={15}
      />

      <pointLight
        position={[3, -2, -3]}
        color="#915eff"
        intensity={15}
      />

      <Stars
        radius={30}
        depth={20}
        count={compact ? 250 : 500}
        factor={2}
        saturation={0}
        fade
        speed={1}
      />

      <Chip />

      <Rings />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping
        rotateSpeed={0.6}
      />

    </Canvas>
    </div>
  )
}
