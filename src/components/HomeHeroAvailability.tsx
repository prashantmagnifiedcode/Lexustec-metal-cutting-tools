"use client";

import React, { useCallback, useEffect, useState } from "react";
import HeroCards from "@/components/HeroCards";
import dynamic from "next/dynamic";

const ListPriceSection = dynamic(() => import("@/components/ListPriceSection"), { ssr: false });
const DownloadCatalogueSection = dynamic(() => import("@/components/DownloadCatalogueSection"), { ssr: false });
const StateAvailabilitySection = dynamic(() => import("@/components/StateAvailabilitySection"), { ssr: false });


type ActiveSection = "price" | "catalogue" | "availability" | null;

export default function HomeHeroAvailability() {
  const [activeSection, setActiveSection] = useState<ActiveSection>(null);

  const handleCardClick = useCallback((section: "price" | "catalogue" | "availability") => {
    setActiveSection((prev) => {
      const next = prev === section ? null : section;
      if (next) {
        const idMap = {
          price: "list-price",
          catalogue: "catalogue",
          availability: "availability",
        };
        window.setTimeout(() => {
          document.getElementById(idMap[next])?.scrollIntoView({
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
      const hash = window.location.hash;
      if (hash === "#availability") {
        setActiveSection("availability");
      } else if (hash === "#list-price") {
        setActiveSection("price");
      } else if (hash === "#catalogue") {
        setActiveSection("catalogue");
      }
    };

    handleHashOpen();
    window.addEventListener("hashchange", handleHashOpen);
    return () => window.removeEventListener("hashchange", handleHashOpen);
  }, []);

  return (
    <>
      <HeroCards onCardClick={handleCardClick} activeSection={activeSection} />
      <ListPriceSection
        isOpen={activeSection === "price"}
        onClose={() => setActiveSection(null)}
      />
      <DownloadCatalogueSection
        isOpen={activeSection === "catalogue"}
        onClose={() => setActiveSection(null)}
      />
      <StateAvailabilitySection
        isOpen={activeSection === "availability"}
        onClose={() => setActiveSection(null)}
      />
    </>
  );
}
