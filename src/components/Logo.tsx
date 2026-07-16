import React from "react";
import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  forceDarkAsset?: boolean;
}

export default function Logo({
  className = "",
  size = "md",
  forceDarkAsset = false,
}: LogoProps) {
  // Sized to fit perfectly inside the navigation bar and mobile drawer
  // with consistent padding, preventing boundary clipping.
  const lightHeightClass = {
    sm: "h-5 md:h-6",
    md: "h-6 md:h-8",
    lg: "h-8 md:h-10",
  }[size];

  // The dark mode logo asset (Lexustec_without_Logo.png) has built-in transparent
  // padding within the image itself. We restore the previous larger sizing values
  // and negative margins to keep it visually balanced and prevent layout shifts.
  const darkHeightClass = {
    sm: "h-10 md:h-14 -my-2 md:-my-4",
    md: "h-14 md:h-20 -my-3 md:-my-[1.625rem]",
    lg: "h-[4.5rem] md:h-[6.5rem] -my-[1.125rem] md:-my-9",
  }[size];

  return (
    <Link href="/" className={`flex items-center group ${className}`}>
      {/* Light Mode Logo */}
      <Image
        src="/lexustec_blue_text_transparent.png"
        alt="LexusTec Logo"
        width={240}
        height={80}
        className={`${lightHeightClass} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] ${
          forceDarkAsset ? "hidden" : "block dark:hidden"
        }`}
        priority
      />
      {/* Dark Mode Logo */}
      <Image
        src="/Lexustec_without_Logo.png"
        alt="LexusTec Logo"
        width={240}
        height={80}
        className={`${darkHeightClass} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] ${
          forceDarkAsset ? "block" : "hidden dark:block"
        }`}
        priority
      />
    </Link>
  );
}
