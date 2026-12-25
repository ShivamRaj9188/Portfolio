"use client";
import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Torus, Box, Sphere } from "@react-three/drei";
import * as THREE from "three";
import { developer, experience } from "@/data/portfolio";

// Dense starfield using BufferGeometry
function Starfield({ count = 2000 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 200;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 200;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 200;
      siz[i] = Math.random() * 1.5 + 0.5;
    }
    return [pos, siz];
  }, [count]);

  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.005;
      pointsRef.current.rotation.x += delta * 0.002;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-size"
          args={[sizes, 1]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        sizeAttenuation
        color="#a0d8ef"
        transparent
        opacity={0.6}
        vertexColors={false}
      />
    </points>
  );
}

// Nebula cloud cluster
function Nebula() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const count = 600;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = Math.random() * 30 + 5;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * Math.PI;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.4;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.003;
  });

  return (
    <points ref={ref} position={[0, 0, -30]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.4} color="#ff1a53" transparent opacity={0.15} sizeAttenuation />
    </points>
  );
}

// Floating wireframe cube
function FloatingCube({ position, color, speed }: { position: [number, number, number]; color: string; speed: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * speed;
      ref.current.rotation.y += delta * speed * 0.7;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <Box ref={ref} args={[0.6, 0.6, 0.6]} position={position}>
        <meshPhongMaterial color={color} wireframe />
      </Box>
    </Float>
  );
}

// Rotating torus ring
function TorusRing({ position, color, radius }: { position: [number, number, number]; color: string; radius: number }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.3;
      ref.current.rotation.z += delta * 0.2;
    }
  });
  return (
    <Torus ref={ref} args={[radius, 0.04, 16, 60]} position={position}>
      <meshPhongMaterial color={color} emissive={color} emissiveIntensity={0.5} transparent opacity={0.7} />
    </Torus>
  );
}

// Neural connections

// Camera drift
function CameraRig() {
  const { camera } = useThree();
  useFrame(({ clock }) => {
    camera.position.x = Math.sin(clock.elapsedTime * 0.1) * 1.5;
    camera.position.y = Math.cos(clock.elapsedTime * 0.08) * 0.8 + 0.5;
  });
  return null;
}

function HeroCanvas({ isMobile }: { isMobile: boolean }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8], fov: 75 }}
      gl={{ antialias: false, alpha: true }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#ff003c" />
      <directionalLight position={[-5, -5, -5]} intensity={0.4} color="#ff1a53" />
      <pointLight position={[0, 0, 2]} intensity={2} color="#ff003c" distance={20} />

      <Starfield count={isMobile ? 1500 : 3000} />
      <Nebula />

      <group scale={[1.75, 1.35, 1]}>
      <FloatingCube position={[-4, 2, -2]} color="#ff003c" speed={0.5} />
      <FloatingCube position={[4, -1, -3]} color="#ff1a53" speed={0.3} />
      <FloatingCube position={[-5, -2, -4]} color="#ff0080" speed={0.7} />
      <FloatingCube position={[5, 3, -5]} color="#ffd700" speed={0.4} />
      
      <FloatingCube position={[3, 2, -1]} color="#ff0080" speed={0.35} />

      
      <TorusRing position={[-5, 0.6, -4]} color="#ff003c" radius={1.5} />
      <TorusRing position={[5.4, -0.6, -5]} color="#ff1a53" radius={2} />
      </group>

      <CameraRig />
    </Canvas>
  );
}

export default function HeroScene({ isMobile }: { isMobile: boolean }) {
  const job = experience[0];
  const [first, last] = developer.name.split(" ");
  return (
    <section id="home" className="relative w-full min-h-screen flex items-center overflow-hidden">
      <HeroCanvas isMobile={isMobile} />
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 60% 55% at 50% 52%, #020010 35%, transparent 100%)" }} />
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 pt-24 flex flex-col items-center text-center" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
        <a href={job.link} className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-[#0c0712] px-5 py-2.5 text-base text-white">
          <span className="w-2 h-2 rounded-full bg-[#ff003c]" />{job.title} at {job.provider}
        </a>
        <h1 className="font-black uppercase leading-[0.92] tracking-tighter text-white text-[15vw] md:text-[9vw]" style={{ fontFamily: "'Orbitron', sans-serif" }}>
          {first}<br /><span className="text-[#ff1f4f]">{last}</span>
        </h1>
        <p className="mt-7 text-xl md:text-2xl font-bold text-white">{developer.title}</p>
        <p className="mt-3 max-w-xl text-lg leading-relaxed text-white/85">{developer.headline}</p>
        <div className="mt-9 flex flex-wrap items-center gap-4 pointer-events-auto">
          <a href="#projects" className="px-8 py-4 rounded-full font-bold text-base bg-white text-black">Explore Work</a>
          <a href={developer.resumeFile} className="px-8 py-4 rounded-full font-bold text-base border border-white/40 text-white">View CV</a>
        </div>
        <div className="mt-8 flex flex-wrap gap-x-7 gap-y-2 text-base text-white/85">
          <a href={developer.github} className="underline underline-offset-4 decoration-[#ff003c]">GitHub</a>
          <a href={developer.linkedin} className="underline underline-offset-4 decoration-[#ff003c]">LinkedIn</a>
          <a href={developer.leetcode} className="underline underline-offset-4 decoration-[#ff003c]">LeetCode</a>
        </div>
      </div>
    </section>
  );
}
