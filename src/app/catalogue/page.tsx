import React from "react";
import type { Metadata } from "next";
import CatalogueViewer from "@/components/CatalogueViewer";

export const metadata: Metadata = {
  title: "Catalogue — Indexable Cutting Inserts Price List | LexusTec",
  description:
    "LexusTec 2026 price list for indexable cutting inserts. Featuring turning inserts including DCMT, CCMT, TNMG, WNMG, VNMG, and CNMG in PVD and CVD coated grades.",
};

export default function CataloguePage() {
  return <CatalogueViewer />;
}
