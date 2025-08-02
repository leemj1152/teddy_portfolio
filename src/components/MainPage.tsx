"use client";

import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import SkillSection from "./sections/SkillSection";

export default function MainPage() {
  return (
    <main className="snap-y snap-mandatory h-screen w-screen overflow-y-scroll scroll-smooth overflow-x-hidden">
      <HeroSection />
      <AboutSection />
      <SkillSection />
    </main>
  );
}
