"use client";

import React, { useCallback, useEffect, useState } from "react";
import HeroCards from "@/components/HeroCards";
import StateAvailabilitySection from "@/components/StateAvailabilitySection";

export default function HomeHeroAvailability() {
  const [isMapOpen, setIsMapOpen] = useState(false);

  const toggleMap = useCallback(() => {
    setIsMapOpen((prev) => {
      const next = !prev;
      if (next) {
        window.setTimeout(() => {
          document.getElementById("availability")?.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        }, 150);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const handleHashOpen = () => {
      if (window.location.hash === "#availability") {
        setIsMapOpen(true);
      }
    };

    handleHashOpen();
    window.addEventListener("hashchange", handleHashOpen);
    return () => window.removeEventListener("hashchange", handleHashOpen);
  }, []);

  return (
    <>
      <HeroCards onAvailabilityClick={toggleMap} isAvailabilityOpen={isMapOpen} />
      <StateAvailabilitySection
        isOpen={isMapOpen}
        onClose={() => setIsMapOpen(false)}
      />
    </>
  );
}
