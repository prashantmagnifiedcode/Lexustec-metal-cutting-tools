import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import CatalogSpinner from "@/components/CatalogSpinner";

const HSSTapCatalog = dynamic(() => import("@/components/HSSTapCatalog"), {
  loading: () => <CatalogSpinner label="Loading HSS Tap Catalog..." />,
});


export const metadata: Metadata = {
  title: "Machine Taps | HSS Tap | LexusTec",
  description: "Explore LexusTec's high-efficiency machine threading taps for various hole types and thread standards.",
};

export default function MachineTapPage() {
  return <HSSTapCatalog initialTab="machine-tap" />;
}
