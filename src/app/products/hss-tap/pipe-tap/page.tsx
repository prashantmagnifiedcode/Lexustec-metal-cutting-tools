import React from "react";
import type { Metadata } from "next";
import HSSTapCatalog from "@/components/HSSTapCatalog";

export const metadata: Metadata = {
  title: "Pipe Taps | HSS Tap | LexusTec",
  description: "Explore LexusTec's pipe thread taps for gas, taper, and American standard threads.",
};

export default function PipeTapPage() {
  return <HSSTapCatalog initialTab="pipe-tap" />;
}
