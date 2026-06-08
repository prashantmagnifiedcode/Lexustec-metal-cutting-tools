import React from "react";
import HeroSlider from "@/components/HeroSlider";
import HeroCards from "@/components/HeroCards";
import AboutSection from "@/components/AboutSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans flex flex-col pb-20">
      <HeroSlider />
      <HeroCards />
      <AboutSection />
    </div>
  );
}


