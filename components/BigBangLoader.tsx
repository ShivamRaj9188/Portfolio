"use client";
import React, { useRef, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { motion, AnimatePresence } from "framer-motion";
import * as THREE from "three";
import { developer } from "@/data/portfolio";

function ExplosionParticles({ isExploding, onComplete }: { isExploding: boolean; onComplete: () => void }) {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 3000; // Optimized
  const positions = useMemo(() => new Float32Array(count * 3), []);
  const velocities = useMemo(() => {
    const v = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const speed = Math.random() * 4 + 1.2;
        v[i * 3] = speed * Math.sin(phi) * Math.cos(theta);
        v[i * 3 + 1] = speed * Math.sin(phi) * Math.sin(theta);
        v[i * 3 + 2] = speed * Math.cos(phi);
    }
    return v;
  }, []);

  const [hasTriggeredComplete, setHasTriggeredComplete] = useState(false);
  const startTime = useRef(0);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    
    if (isExploding) {
      if (startTime.current === 0) startTime.current = state.clock.elapsedTime;
      const elapsed = state.clock.elapsedTime - startTime.current;

      const pos = pointsRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < count; i++) {
        const factor = delta * (1 + elapsed * 1.5) * 100;
        pos[i * 3] += velocities[i * 3] * factor;
        pos[i * 3 + 1] += velocities[i * 3 + 1] * factor;
        pos[i * 3 + 2] += velocities[i * 3 + 2] * factor;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      pointsRef.current.rotation.y += delta * 0.03;

      const mat = pointsRef.current.material as THREE.PointsMaterial;
      if (elapsed > 1.2) {
        mat.opacity = Math.max(0, 1 - (elapsed - 1.2) * 0.6);
      }

      if (elapsed > 1.8 && !hasTriggeredComplete) {
        setHasTriggeredComplete(true);
        onComplete();
      }
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        color="#ff003c"
        transparent
        opacity={1}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function DispersingPlanets({ isExploding }: { isExploding: boolean }) {
  const count = 15; // Optimized
  const planets = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => ({
      velocity: [(Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7] as [number, number, number],
      rotationVelocity: [Math.random() * 0.2, Math.random() * 0.2, Math.random() * 0.2] as [number, number, number],
      type: i % 3,
      size: Math.random() * 0.4 + 0.2,
      color: i % 2 === 0 ? "#ff003c" : "#ffffff"
    }));
  }, []);

  const refs = useRef<(THREE.Mesh | null)[]>([]);
  // before the bang the seeds circle the spark, clear of the text below
  const { size } = useThree();
  const wide = size.width > 768 ? 1 : 0.48;
  const startTime = useRef(0);

  useFrame((state, delta) => {
    if (!isExploding) {
      refs.current.forEach((ref, i) => {
        if (!ref) return;
        const ring = i % 3, a = (i / count) * Math.PI * 2 * 3 + state.clock.elapsedTime * (0.5 - ring * 0.12), r = (3 + ring * 1.7) * wide;
        ref.position.set(Math.cos(a) * r, 6.4 + Math.sin(a) * r * 0.32, Math.sin(a) * r * -0.6);
        ref.rotation.y += delta * 0.6;
      });
    }
    if (isExploding) {
      if (startTime.current === 0) startTime.current = state.clock.elapsedTime;
      const elapsed = state.clock.elapsedTime - startTime.current;

      refs.current.forEach((ref, i) => {
        if (!ref) return;
        const p = planets[i];
        const factor = (1 + elapsed * 5) * 140;
        ref.position.x = p.velocity[0] * factor * delta + ref.position.x;
        ref.position.y = p.velocity[1] * factor * delta + ref.position.y;
        ref.position.z = p.velocity[2] * factor * delta + ref.position.z;
        ref.rotation.x += p.rotationVelocity[0] * 40 * delta;
        ref.rotation.y += p.rotationVelocity[1] * 40 * delta;

        const mat = ref.material as THREE.MeshPhongMaterial;
        if (elapsed > 1.0) {
          mat.opacity = Math.max(0, 1 - (elapsed - 1.0) * 1.5);
        }
      });
    }
  });

  return (
    <group>
      {planets.map((p, i) => (
        <mesh key={i} ref={(el) => (refs.current[i] = el)}>
          {p.type === 0 && <sphereGeometry args={[p.size, 8, 8]} />}
          {p.type === 1 && <boxGeometry args={[p.size, p.size, p.size]} />}
          {p.type === 2 && <torusGeometry args={[p.size, 0.04, 8, 16]} />}
          <meshPhongMaterial color={p.color} transparent opacity={1} emissive={p.color} emissiveIntensity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export default function BigBangLoader({ onEnter }: { onEnter: () => void }) {
  const [isExploding, setIsExploding] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);

  const handleInitiate = () => {
    // Flash first, then explode
    setIsFlashing(true);
    setTimeout(() => {
      setIsExploding(true);
    }, 300); // Particles start 300ms after flash
  };

  return (
    <motion.div 
      className="fixed inset-0 z-[200] bg-black flex items-center justify-center overflow-hidden"
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2 }}
    >
      <div className="absolute inset-0 z-10 pointer-events-none">
        <Canvas 
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 15] }}
          gl={{ antialias: false }}
        >
          <ambientLight intensity={0.5} />
          <pointLight position={[0, 0, 0]} intensity={2.5} color="#ffffff" />
          <ExplosionParticles isExploding={isExploding} onComplete={onEnter} />
          <DispersingPlanets isExploding={isExploding} />
        </Canvas>
      </div>

      <AnimatePresence>
        {!isExploding && (
          <motion.div 
            className="z-50 flex flex-col items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 2 }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute left-1/2 top-[21.5vh] -translate-x-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white shadow-[0_0_30px_8px_rgba(255,255,255,0.75),0_0_120px_50px_rgba(255,0,60,0.55)]" />
            <div className="text-center px-6 mt-[30vh] md:mt-[34vh]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              <h1 className="text-[34px] md:text-6xl font-black uppercase tracking-tight text-white" style={{ fontFamily: "'Orbitron', sans-serif" }}>{developer.name}</h1>
              <p className="mt-3 text-lg md:text-2xl font-bold text-white">{developer.title}</p>
              <p className="mt-5 text-lg md:text-xl text-white/85">Every universe starts with one spark. This one holds my work.</p>
              <button
                onClick={handleInitiate}
                autoFocus
                className="mt-8 px-9 py-5 md:px-12 md:py-6 rounded-full bg-[#e0002f] text-white text-xl md:text-2xl font-bold cursor-pointer transition-transform duration-300 hover:scale-105 outline-none focus-visible:ring-4 ring-white/60"
              >
                Initiate the universe
              </button>
              <p className="mt-5 text-base text-white/75">Opens my projects, experience and CV</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full-screen flash */}
      <AnimatePresence>
        {isFlashing && (
          <motion.div
            key="flash"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{ duration: 0.6, times: [0, 0.1, 0.3, 1] }}
            onAnimationComplete={() => setIsFlashing(false)}
            className="absolute inset-0 z-[100] pointer-events-none"
            style={{
              background: "radial-gradient(circle, #ffffff, #ff003c44)",
            }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  );
}
