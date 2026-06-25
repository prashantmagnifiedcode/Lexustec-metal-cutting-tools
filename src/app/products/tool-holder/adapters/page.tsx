import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import CatalogSpinner from "@/components/CatalogSpinner";

const ToolAdaptersCatalog = dynamic(() => import("@/components/ToolAdaptersCatalog"), {
  loading: () => <CatalogSpinner label="Loading Adapters Catalog..." />,
});


export const metadata: Metadata = {
  title: "Precision Tool Adapters | LexusTec",
  description: "Browse high-precision machinery tool adapters from LexusTec, including Collet Chuck Adapters, Face Mill Adapters, Side Lock Adapters, and DMC Adapters designed for extreme accuracy.",
};

export default function ToolAdaptersPage() {
  return <ToolAdaptersCatalog />;
}
