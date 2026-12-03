import { useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

/*
 * "Live data core" — a nod to the real-time IoT / SCADA work:
 * a liquid core, a wire shell, three orbit rings carrying glowing packets (MQTT messages),
 * and a field of particles. Follows the pointer and drifts back as you scroll.
 */

function Packets({ radius, count, speed, tilt, color }) {
  const mesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const offsets = useMemo(() => Array.from({ length: count }, (_, i) => (i / count) * Math.PI * 2 + Math.random() * 0.4), [count]);
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    offsets.forEach((o, i) => {
      const a = o + t;
      dummy.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0);
      const s = 0.035 + 0.025 * Math.sin(a * 3 + i);
      dummy.scale.setScalar(s / 0.05);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.004, 8, 200]} />
        <meshBasicMaterial color={color} transparent opacity={0.28} />
      </mesh>
      <instancedMesh ref={mesh} args={[null, null, count]}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

function Particles({ count = 1600 }) {
  const ref = useRef();
  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const a = new THREE.Color('#3cf0c5');
    const b = new THREE.Color('#8b6bff');
    for (let i = 0; i < count; i++) {
      const r = 3.2 + Math.random() * 6;
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.6;
      pos[i * 3 + 2] = r * Math.cos(ph) - 2;
      const c = a.clone().lerp(b, Math.random());
      col.set([c.r, c.g, c.b], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, [count]);
  useFrame((_, dt) => { ref.current.rotation.y += dt * 0.025; ref.current.rotation.x += dt * 0.006; });
  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial size={0.022} vertexColors transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} sizeAttenuation />
    </points>
  );
}

function Rig({ children, scrollRef }) {
  const group = useRef();
  const { pointer, camera } = useThree();
  useFrame((_, dt) => {
    const k = 1 - Math.pow(0.001, dt);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, pointer.x * 0.45, k * 0.6);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -pointer.y * 0.3, k * 0.6);
    const s = scrollRef.current || 0;              // 0 → 1 while the hero scrolls away
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, 6 + s * 3.5, k);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, -s * 1.2, k);
    camera.lookAt(0, 0, 0);
  });
  return <group ref={group}>{children}</group>;
}

function Core() {
  const shell = useRef();
  useFrame((_, dt) => { shell.current.rotation.y -= dt * 0.12; shell.current.rotation.z += dt * 0.05; });
  return (
    <Float speed={1.4} rotationIntensity={0.6} floatIntensity={0.9}>
      <group scale={0.88}>
      <mesh>
        <icosahedronGeometry args={[1.15, 32]} />
        <MeshDistortMaterial color="#9a7dff" emissive="#3b1aa8" emissiveIntensity={0.45} roughness={0.18} metalness={0.15} clearcoat={1} clearcoatRoughness={0.15} distort={0.42} speed={1.8} />
      </mesh>
      <mesh ref={shell} scale={1.55}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#3cf0c5" wireframe transparent opacity={0.22} />
      </mesh>
      {/* inner glow halo */}
      <mesh scale={1.35}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#6c4cff" transparent opacity={0.08} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>
      </group>
    </Float>
  );
}

export default function HeroScene({ active, scrollRef }) {
  return (
    <Canvas
      className="hero-canvas"
      dpr={[1, 1.75]}
      frameloop={active ? 'always' : 'never'}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 3, 4]} intensity={90} color="#3cf0c5" />
      <directionalLight position={[2, 4, 5]} intensity={1.6} color="#ffffff" />
      <pointLight position={[-4, -2, 3]} intensity={55} color="#ff5fd2" />
      <pointLight position={[0, 4, -3]} intensity={30} color="#8b6bff" />
      <Rig scrollRef={scrollRef}>
        <group position={[1.9, 0.1, 0]}>
          <Core />
          <Packets radius={2.05} count={9} speed={0.55} tilt={[1.2, 0.2, 0]} color="#3cf0c5" />
          <Packets radius={2.45} count={7} speed={-0.4} tilt={[0.4, 1.1, 0.3]} color="#b79bff" />
          <Packets radius={2.85} count={5} speed={0.3} tilt={[-0.6, 0.5, 1.2]} color="#ff7bd8" />
        </group>
        <Particles />
      </Rig>
    </Canvas>
  );
}
