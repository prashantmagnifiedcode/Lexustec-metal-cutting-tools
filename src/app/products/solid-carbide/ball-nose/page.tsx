import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import CatalogSpinner from "@/components/CatalogSpinner";

const SolidCarbideCatalog = dynamic(() => import("@/components/SolidCarbideCatalog"), {
  loading: () => <CatalogSpinner label="Loading Solid Carbide Catalog..." />,
});


export const metadata: Metadata = {
  title: "Precision Solid Carbide Ball Nose Cutters | LexusTec",
  description: "Explore LexusTec's precision Solid Carbide Ball Nose profiling tools. Available in Standard, Long, and Extra Long series for 3D contouring up to 65 HRC.",
};

export default function BallNoseCatalogPage() {
  return <SolidCarbideCatalog toolType="ball-nose" />;
}
