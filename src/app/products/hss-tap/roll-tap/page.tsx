import React from "react";
import type { Metadata } from "next";
import HSSTapCatalog from "@/components/HSSTapCatalog";

export const metadata: Metadata = {
  title: "Roll Form Taps | HSS Tap | LexusTec",
  description: "Explore LexusTec's high-speed fluteless thread rolling taps for chipless thread generation.",
};

export default function RollTapPage() {
  return <HSSTapCatalog initialTab="roll-tap" />;
}
