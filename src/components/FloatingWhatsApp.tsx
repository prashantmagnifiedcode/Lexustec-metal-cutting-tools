"use client";
import React from 'react';

export default function FloatingWhatsApp() {
  // Replace with actual phone number (include country code, e.g., 1234567890)
  const phoneNumber = ""; 
  const message = "Hello, I would like to know more about your services.";
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_4px_15px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform duration-300 group"
      aria-label="Chat with us on WhatsApp"
    >
      <i className="ri-whatsapp-line text-3xl z-10 drop-shadow-sm"></i>
      {/* Ping effect behind the button */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30 -z-10"></span>
    </a>
  );
}
