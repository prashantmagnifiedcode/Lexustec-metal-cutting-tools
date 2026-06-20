import React from "react";
import type { Metadata } from "next";
import HSSTapCatalog from "@/components/HSSTapCatalog";

export const metadata: Metadata = {
  title: "Hand Taps | HSS Tap | LexusTec",
  description: "Explore LexusTec's general purpose manual thread tap sets.",
};

export default function HandTapPage() {
  return <HSSTapCatalog initialTab="hand-tap" />;
}
