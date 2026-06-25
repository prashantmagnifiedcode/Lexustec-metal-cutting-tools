import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import CatalogSpinner from "@/components/CatalogSpinner";

const SolidCarbideCatalog = dynamic(() => import("@/components/SolidCarbideCatalog"), {
  loading: () => <CatalogSpinner label="Loading Solid Carbide Catalog..." />,
});


export const metadata: Metadata = {
  title: "High-Performance Solid Carbide End Mills | LexusTec",
  description: "Explore LexusTec's high-performance Solid Carbide End Mills. Available in Standard, Long, and Extra Long series for milling materials rated up to 65 HRC.",
};

export default function EndmillCatalogPage() {
  return <SolidCarbideCatalog toolType="endmill" />;
}
