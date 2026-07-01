import React from "react";
import HeroSlider from "@/components/HeroSlider";
import HomeHeroAvailability from "@/components/HomeHeroAvailability";
import TrustSection from "@/components/TrustSection";
import ProductsSection from "@/components/ProductsSection";
import CustomToolBanner from "@/components/CustomToolBanner";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-zinc-50 dark:bg-zinc-950 font-sans flex flex-col pb-20">
      <HeroSlider />
      <HomeHeroAvailability />
      <TrustSection />
      <ProductsSection />
      <CustomToolBanner />
      <AboutSection />
      <ContactSection />
    </div>
  );
}
