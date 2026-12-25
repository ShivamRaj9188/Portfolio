"use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import BigBangLoader from "@/components/BigBangLoader";
import Navbar from "@/components/Navbar";
import { useIsMobile } from "@/hooks/useIsMobile";

// Dynamic imports to prevent SSR issues with Three.js
const HeroScene = dynamic(() => import("@/components/HeroScene"), { ssr: false });
const JourneyScene = dynamic(() => import("@/components/JourneyScene"), { ssr: false });
const SkillsGalaxy = dynamic(() => import("@/components/SkillsGalaxy"), { ssr: false });
const ProjectsUniverse = dynamic(() => import("@/components/ProjectsUniverse"), { ssr: false });
const AchievementsScene = dynamic(() => import("@/components/AchievementsScene"), { ssr: false });
const ContactPlanet = dynamic(() => import("@/components/ContactPlanet"), { ssr: false });
const MottoSection = dynamic(() => import("@/components/MottoSection"), { ssr: false });

export default function Home() {
  const isMobile = useIsMobile();
  const [started, setStarted] = useState(false);
  if (!started) return <BigBangLoader onEnter={() => setStarted(true)} />;
  return (
    <main className="relative bg-[#020010] min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroScene isMobile={isMobile} />
      <ProjectsUniverse />
      <JourneyScene />
      <SkillsGalaxy />
      <AchievementsScene />
      <MottoSection />
      <ContactPlanet />
    </main>
  );
}
