import React from "react";
import type { Metadata } from "next";
import ToolAccessoriesCatalog from "@/components/ToolAccessoriesCatalog";

export const metadata: Metadata = {
  title: "Precision Tool Accessories | LexusTec",
  description: "Browse high-precision machinery tool accessories from LexusTec, including Collets, Nuts, Spanners, Pull Studs, and DMC Collets designed for extreme accuracy.",
};

export default function ToolAccessoriesPage() {
  return <ToolAccessoriesCatalog />;
}
