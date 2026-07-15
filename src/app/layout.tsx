import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "remixicon/fonts/remixicon.css";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";
import ClientLayoutWrapper from "@/components/ClientLayoutWrapper";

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
      suppressHydrationWarning
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 font-sans overflow-x-hidden">
        <SessionProviderWrapper>
          <ClientLayoutWrapper>
            {children}
          </ClientLayoutWrapper>
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
