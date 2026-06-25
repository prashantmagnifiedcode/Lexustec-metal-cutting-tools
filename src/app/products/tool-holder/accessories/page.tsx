import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import CatalogSpinner from "@/components/CatalogSpinner";

const ToolAccessoriesCatalog = dynamic(() => import("@/components/ToolAccessoriesCatalog"), {
  loading: () => <CatalogSpinner label="Loading Accessories Catalog..." />,
});


export const metadata: Metadata = {
  title: "Precision Tool Accessories | LexusTec",
  description: "Browse high-precision machinery tool accessories from LexusTec, including Collets, Nuts, Spanners, Pull Studs, and DMC Collets designed for extreme accuracy.",
};

export default function ToolAccessoriesPage() {
  return <ToolAccessoriesCatalog />;
}
