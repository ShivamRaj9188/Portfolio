"use client";
import { useRef, useState, type Dispatch, type SetStateAction } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html, Sphere, Torus } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import { skills, toolsPlatformsTable } from "@/data/portfolio";

// Central energy core
function EnergyCore() {
  const ref = useRef<THREE.Mesh>(null);
  const innerRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.y = clock.elapsedTime * 0.3;
    if (innerRef.current) {
      innerRef.current.rotation.x = clock.elapsedTime * 0.5;
      const pulse = 1 + Math.sin(clock.elapsedTime * 2) * 0.1;
      innerRef.current.scale.setScalar(pulse);
    }
  });
  return (
    <group>
      <Sphere ref={ref} args={[0.6, 32, 32]} position={[0, 0, 0]}>
        <meshPhongMaterial color="#ff003c" emissive="#ff003c" emissiveIntensity={1} transparent opacity={0.9} />
      </Sphere>
      <Sphere ref={innerRef} args={[0.9, 16, 16]} position={[0, 0, 0]}>
        <meshPhongMaterial color="#ff1a53" emissive="#ff1a53" emissiveIntensity={0.3} transparent opacity={0.15} wireframe />
      </Sphere>
      <pointLight position={[0, 0, 0]} intensity={3} color="#ff003c" distance={15} />
    </group>
  );
}

// One planet per skill. Its name shows while it is hovered, tapped or passed over.
function SkillPlanet({ angle, radius, speed, color, label, yOffset, active, setActive }: {
  angle: number; radius: number; speed: number; color: string; label: string; yOffset: number;
  active: string | null; setActive: Dispatch<SetStateAction<string | null>>;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const t = useRef(angle);
  const isActive = active === label;

  useFrame((_, delta) => {
    // the planet waits while its name is showing, so it doesn't slip away from the pointer
    if (!isActive) t.current += delta * speed;
    groupRef.current?.position.set(
      Math.cos(t.current) * radius,
      yOffset + Math.sin(t.current * 2) * 0.2,
      Math.sin(t.current) * radius
    );
    const scale = isActive ? 1.5 : 1;
    meshRef.current?.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
  });

  return (
    <group ref={groupRef}>
      <Sphere ref={meshRef} args={[0.24, 24, 24]}>
        <meshPhongMaterial color={color} emissive={color} emissiveIntensity={isActive ? 1 : 0.5} />
      </Sphere>
      {/* Larger invisible target, easy to hit with a mouse or finger */}
      <mesh
        onPointerOver={(e) => { e.stopPropagation(); setActive(label); }}
        onPointerOut={() => setActive((current) => (current === label ? null : current))}
        onClick={(e) => { e.stopPropagation(); setActive(label); }}
      >
        <sphereGeometry args={[0.5, 12, 12]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      {isActive && (
        <Html calculatePosition={labelPosition} zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
          <p
            className="-translate-x-1/2 whitespace-nowrap rounded-full bg-[#0c0712] border px-5 py-2 text-lg font-bold text-white"
            style={{ borderColor: color, fontFamily: "'Orbitron', sans-serif" }}
          >
            {label}
          </p>
        </Html>
      )}
    </group>
  );
}

// Just above the planet, kept inside the edges of the screen
const labelPoint = new THREE.Vector3();
function labelPosition(el: THREE.Object3D, camera: THREE.Camera, size: { width: number; height: number }) {
  labelPoint.setFromMatrixPosition(el.matrixWorld).project(camera);
  const x = (labelPoint.x * 0.5 + 0.5) * size.width;
  const y = (0.5 - labelPoint.y * 0.5) * size.height;
  return [Math.min(Math.max(x, 100), size.width - 100), Math.max(y - 78, 0)];
}

// Orbit ring guide
function OrbitRing({ radius, color, y = 0 }: { radius: number; color: string; y?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  return (
    <Torus ref={ref} args={[radius, 0.01, 4, 80]} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <meshPhongMaterial color={color} transparent opacity={0.2} />
    </Torus>
  );
}

const orbits = [
  { names: skills.languages, radius: 2.5, speed: 0.3, y: 0, ring: "#ff003c", colors: ["#ff003c", "#ff1a53", "#ff0080", "#ffd700"] },
  { names: skills.frameworksLibraries, radius: 4, speed: 0.2, y: 0.5, ring: "#ff1a53", colors: ["#00ff88", "#ff6b6b", "#4ecdc4", "#45b7d1"] },
  { names: [...skills.toolsPlatforms, ...skills.osScripting], radius: 5.5, speed: 0.13, y: -0.5, ring: "#ff0080", colors: ["#fdcb6e", "#e17055", "#74b9ff"] },
];

function SkillSystem() {
  const [active, setActive] = useState<string | null>(null);
  const narrow = useThree((state) => state.size.width < 640);
  return (
    <group scale={narrow ? 0.62 : 1}>
      <EnergyCore />
      {orbits.map((orbit) => (
        <group key={orbit.ring}>
          <OrbitRing radius={orbit.radius} color={orbit.ring} y={orbit.y} />
          {orbit.names.map((name, i) => (
            <SkillPlanet
              key={name}
              angle={(i / orbit.names.length) * Math.PI * 2}
              radius={orbit.radius}
              speed={orbit.speed}
              color={orbit.colors[i % orbit.colors.length]}
              label={name}
              yOffset={orbit.y}
              active={active}
              setActive={setActive}
            />
          ))}
        </group>
      ))}
    </group>
  );
}

function SkillsCanvas() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 5, 9.5], fov: 60 }}
      gl={{ antialias: false, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 10, 0]} intensity={1} color="white" />
      <SkillSystem />
    </Canvas>
  );
}

export default function SkillsGalaxy() {
  return (
    <section id="skills" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden py-24">
      <div className="absolute inset-x-0 top-[230px] h-[62vh]"><SkillsCanvas /></div>

      {/* Section content: lets the pointer through to the planets behind it */}
      <div className="pointer-events-none relative z-10 w-full md:w-10/12 lg:w-8/12 px-6 h-full flex flex-col justify-center items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16"
        >
          <p className="text-[#ff003c] text-sm md:text-base tracking-[0.12em] uppercase font-bold mb-8" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            03 / Proficiency
          </p>
          <h2 
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black uppercase leading-[1.1] text-white tracking-tighter"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            Skills Engine
          </h2>
          <p className="mt-6 mx-auto text-white/75 text-sm md:text-base font-medium max-w-md leading-relaxed" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Hover over or tap the orbiting planets to explore the technology stack powering my universes.
          </p>
        </motion.div>

        <dl className="pointer-events-auto mt-[54vh] glass-strong rounded-3xl w-full max-w-4xl text-left px-6 md:px-10 py-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          {toolsPlatformsTable.map((row) => (
            <div key={row.category} className="grid md:grid-cols-[240px_1fr] gap-1 md:gap-6 py-5 border-b border-white/15 last:border-0">
              <dt className="text-lg font-bold text-white">{row.category}</dt>
              <dd className="text-lg text-white/85">{row.tools}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
