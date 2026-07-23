"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingEnquiryButton from "@/components/FloatingEnquiryButton";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function ClientLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  
  // Check if current route is within the dashboard
  const isDashboard = pathname?.startsWith("/dashboard");

  if (isDashboard) {
    // For dashboard routes, we don't render the global header/footer
    // and we don't add the top padding.
    return <main className="flex-1 flex flex-col">{children}</main>;
  }

  return (
    <>
      <Header />
      {/* <FloatingEnquiryButton /> */}
      <FloatingWhatsApp />
      {/* Apply top padding ONLY on non-dashboard pages to account for the fixed Header */}
      <main className="flex-1 flex flex-col pt-24">{children}</main>
      <Footer />
    </>
  );
}
