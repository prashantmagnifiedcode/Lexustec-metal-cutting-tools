import React from "react";
import Link from "next/link";
import Image from "next/image";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({
  className = "",
  size = "md",
}: LogoProps) {
  // Sized larger to compensate for transparent padding inside the image asset,
  // while using negative margins to keep the navigation bar compact.
  const heightClass = {
    sm: "h-14 -my-4",
    md: "h-20 -my-6.5",
    lg: "h-26 -my-9",
  }[size];

  return (
    <Link href="/" className={`flex items-center group ${className}`}>
      <Image
        src="/Lexustec_without_Logo.png"
        alt="LexusTec Logo"
        width={240}
        height={80}
        className={`${heightClass} w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02] rounded-md`}
        priority
      />
    </Link>
  );
}
