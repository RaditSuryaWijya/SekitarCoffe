import React from "react";
import type { Metadata } from "next";
import { QrGeneratorClient } from "@/components/QrGeneratorClient";

export const metadata: Metadata = {
  title: "Generator QR Meja — SEKITAR COFFEE AND CHILL",
  description:
    "Buat, unduh, dan cetak QR Code menu per meja untuk SEKITAR COFFEE AND CHILL.",
};

export default function QrGeneratorPage() {
  return <QrGeneratorClient />;
}

