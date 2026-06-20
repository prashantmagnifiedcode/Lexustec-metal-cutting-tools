import React from "react";
import type { Metadata } from "next";
import ToolAdaptersCatalog from "@/components/ToolAdaptersCatalog";

export const metadata: Metadata = {
  title: "Precision Tool Adapters | LexusTec",
  description: "Browse high-precision machinery tool adapters from LexusTec, including Collet Chuck Adapters, Face Mill Adapters, Side Lock Adapters, and DMC Adapters designed for extreme accuracy.",
};

export default function ToolAdaptersPage() {
  return <ToolAdaptersCatalog />;
}
