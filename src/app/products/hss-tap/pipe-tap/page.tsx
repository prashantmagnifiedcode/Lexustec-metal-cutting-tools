import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import CatalogSpinner from "@/components/CatalogSpinner";

const HSSTapCatalog = dynamic(() => import("@/components/HSSTapCatalog"), {
  loading: () => <CatalogSpinner label="Loading HSS Tap Catalog..." />,
});


export const metadata: Metadata = {
  title: "Pipe Taps | HSS Tap | LexusTec",
  description: "Explore LexusTec's pipe thread taps for gas, taper, and American standard threads.",
};

export default function PipeTapPage() {
  return <HSSTapCatalog initialTab="pipe-tap" />;
}
