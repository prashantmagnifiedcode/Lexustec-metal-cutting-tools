import React from "react";
import type { Metadata } from "next";
import HSSTapCatalog from "@/components/HSSTapCatalog";

export const metadata: Metadata = {
  title: "Machine Taps | HSS Tap | LexusTec",
  description: "Explore LexusTec's high-efficiency machine threading taps for various hole types and thread standards.",
};

export default function MachineTapPage() {
  return <HSSTapCatalog initialTab="machine-tap" />;
}
