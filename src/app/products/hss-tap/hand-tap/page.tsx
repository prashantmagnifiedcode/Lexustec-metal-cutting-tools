import React from "react";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import CatalogSpinner from "@/components/CatalogSpinner";

const HSSTapCatalog = dynamic(() => import("@/components/HSSTapCatalog"), {
  loading: () => <CatalogSpinner label="Loading HSS Tap Catalog..." />,
});


export const metadata: Metadata = {
  title: "Hand Taps | HSS Tap | LexusTec",
  description: "Explore LexusTec's general purpose manual thread tap sets.",
};

export default function HandTapPage() {
  return <HSSTapCatalog initialTab="hand-tap" />;
}
