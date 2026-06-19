import React from "react";
import type { Metadata } from "next";
import SolidCarbideCatalog from "@/components/SolidCarbideCatalog";

export const metadata: Metadata = {
  title: "Precision Solid Carbide Ball Nose Cutters | LexusTec",
  description: "Explore LexusTec's precision Solid Carbide Ball Nose profiling tools. Available in Standard, Long, and Extra Long series for 3D contouring up to 65 HRC.",
};

export default function BallNoseCatalogPage() {
  return <SolidCarbideCatalog toolType="ball-nose" />;
}
