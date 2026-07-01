import React, { Suspense } from "react";
import type { Metadata } from "next";
import CustomToolForm from "@/components/CustomToolForm";

export const metadata: Metadata = {
  title: "Custom Solid Carbide Tools | LexusTec",
  description: "Request customized solid carbide reamers and hole mills engineered to your exact specifications.",
};

export default function CustomToolsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen py-24 flex items-center justify-center">Loading custom tool builder...</div>}>
      <CustomToolForm />
    </Suspense>
  );
}
