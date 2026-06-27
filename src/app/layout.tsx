import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingEnquiryButton from "@/components/FloatingEnquiryButton";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import "./globals.css";
import "remixicon/fonts/remixicon.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "LexusTec | Trusted Technology & IT Solutions",
  description: "LexusTec delivers enterprise-grade IT consulting, custom software development, cloud computing, and advanced cybersecurity solutions to drive business growth.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pt-24 bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 font-sans overflow-x-hidden">
        <Header />
        <FloatingEnquiryButton />
        <FloatingWhatsApp />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
