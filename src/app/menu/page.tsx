import React, { Suspense } from "react";
import type { Metadata } from "next";
import { MenuClient } from "@/components/MenuClient";

export const metadata: Metadata = {
  title: "QR Menu — SEKITAR COFFEE AND CHILL",
  description:
    "Pesan kopi, teh pilihan, dessert, dan camilan favorit di SEKITAR COFFEE AND CHILL Taliwang langsung dari meja Anda.",
};

export default function MenuPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F8F9F5] text-sm text-[#6B7268]">
          Memuat QR Menu Sekitar...
        </div>
      }
    >
      <MenuClient />
    </Suspense>
  );
}

