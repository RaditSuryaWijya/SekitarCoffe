"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, MessageCircle } from "lucide-react";
import { SekitarLogo } from "./SekitarLogo";
import { BUSINESS_INFO } from "@/data/business";

const NAV_LINKS = [
  { label: "Tentang", href: "#tentang" },
  { label: "Menu Unggulan", href: "#menu-unggulan" },
  { label: "Suasana & Fasilitas", href: "#fasilitas" },
  { label: "Lokasi", href: "#lokasi" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const waContactUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo Sekitar Coffee & Chill, saya ingin bertanya / reservasi tempat."
  )}`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#DCE2D7] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="focus:outline-none">
          <SekitarLogo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#6B7268] transition-colors hover:text-[#2F3E2E]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={waContactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#5F7856] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#2F3E2E]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
            Hubungi Kami
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE2D7] text-[#1F2421] transition-colors hover:bg-[#F8F9F5]"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#DCE2D7] bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-sm font-medium text-[#1F2421] hover:bg-[#F8F9F5]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2 flex flex-col gap-2">
              <a
                href={waContactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5F7856] px-4 py-2.5 text-sm font-medium text-white"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.75} />
                Hubungi Kami
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

