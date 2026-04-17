"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site-data";

export function WhatsAppButton() {
  const url = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
    "Hello TTB Technologies, I would like to inquire about your CNC machines.",
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-lg transition-all duration-300 hover:bg-green-600 hover:scale-110 animate-bounce"
      aria-label="Chat on WhatsApp"
      style={{ animationDuration: "2s" }}
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
