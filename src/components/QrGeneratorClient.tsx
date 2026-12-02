"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import QRCode from "qrcode";
import {
  ArrowLeft,
  Copy,
  Check,
  Download,
  Printer,
  QrCode,
  ExternalLink,
  Layers,
  SlidersHorizontal,
} from "lucide-react";
import { SekitarEmblem, SekitarLogo } from "./SekitarLogo";

const DEFAULT_TABLES = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
  "Outdoor-01",
  "Outdoor-02",
];

function QrCard({
  url,
  tableLabel,
  qrColor,
  showActions = true,
}: {
  url: string;
  tableLabel: string;
  qrColor: string;
  showActions?: boolean;
}) {
  const [svgMarkup, setSvgMarkup] = useState<string>("");
  const [pngUrl, setPngUrl] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    QRCode.toString(url, {
      type: "svg",
      margin: 1,
      width: 240,
      color: {
        dark: qrColor,
        light: "#FFFFFF",
      },
    })
      .then((svg) => {
        if (active) setSvgMarkup(svg);
      })
      .catch(() => {});

    QRCode.toDataURL(url, {
      margin: 2,
      width: 800,
      color: {
        dark: qrColor,
        light: "#FFFFFF",
      },
    })
      .then((dataUrl) => {
        if (active) setPngUrl(dataUrl);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, [url, qrColor]);

  function handleCopy() {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  function handleDownloadSvg() {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: "image/svg+xml" });
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = `qr-sekitar-${tableLabel.toLowerCase().replace(/\s+/g, "-")}.svg`;
    a.click();
    URL.revokeObjectURL(blobUrl);
  }

  return (
    <div className="break-inside-avoid rounded-3xl border border-[#DCE2D7] bg-white p-6 text-center shadow-xs">
      {/* Header Kartu */}
      <div className="flex items-center justify-center gap-2.5 border-b border-[#DCE2D7] pb-3.5">
        <SekitarEmblem className="h-8 w-5" />
        <div className="text-left leading-tight">
          <p className="font-serif text-sm font-semibold text-[#1F2421]">
            SEKITAR
          </p>
          <p className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#6B7268]">
            COFFEE &amp; CHILL
          </p>
        </div>
      </div>

      {/* Badge Nomor Meja */}
      <div className="mt-4">
        <span className="inline-block rounded-full bg-[#5F7856] px-4 py-1 text-xs font-semibold tracking-wide text-white">
          {tableLabel}
        </span>
      </div>

      {/* QR Code */}
      <div className="mx-auto mt-4 flex h-48 w-48 items-center justify-center rounded-2xl border border-[#DCE2D7] bg-white p-3">
        {svgMarkup ? (
          <div
            className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
            dangerouslySetInnerHTML={{ __html: svgMarkup }}
          />
        ) : (
          <div className="h-full w-full animate-pulse rounded-xl bg-[#F8F9F5]" />
        )}
      </div>

      <p className="mt-3 font-serif text-sm font-semibold text-[#1F2421]">
        Scan untuk Buka Menu &amp; Pesan
      </p>
      <p className="mt-0.5 break-all text-[10px] text-[#6B7268]">{url}</p>

      {/* Action Buttons (Hidden on Print) */}
      {showActions && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-[#DCE2D7] pt-4 print:hidden">
          {pngUrl && (
            <a
              href={pngUrl}
              download={`qr-sekitar-${tableLabel
                .toLowerCase()
                .replace(/\s+/g, "-")}.png`}
              className="inline-flex items-center gap-1 rounded-full bg-[#5F7856] px-3 py-1.5 text-[11px] font-semibold text-white transition-colors hover:bg-[#2F3E2E]"
            >
              <Download className="h-3 w-3" />
              PNG
            </a>
          )}
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="inline-flex items-center gap-1 rounded-full border border-[#5F7856] px-3 py-1.5 text-[11px] font-semibold text-[#5F7856] transition-colors hover:bg-[#F8F9F5]"
          >
            <Download className="h-3 w-3" />
            SVG
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 rounded-full border border-[#DCE2D7] px-3 py-1.5 text-[11px] font-medium text-[#1F2421] transition-colors hover:border-[#5F7856]"
          >
            {copied ? (
              <>
                <Check className="h-3 w-3 text-[#5F7856]" />
                Disalin
              </>
            ) : (
              <>
                <Copy className="h-3 w-3" />
                Salin
              </>
            )}
          </button>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Buka Link Menu"
            className="inline-flex items-center justify-center rounded-full border border-[#DCE2D7] p-1.5 text-[#6B7268] hover:border-[#5F7856] hover:text-[#2F3E2E]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}

export function QrGeneratorClient() {
  const [baseUrl, setBaseUrl] = useState("http://localhost:3001");
  const [mode, setMode] = useState<"single" | "batch">("single");
  const [singleTable, setSingleTable] = useState("04");
  const [includeTableParam, setIncludeTableParam] = useState(true);
  const [qrColor, setQrColor] = useState<"#1F2421" | "#2F3E2E">("#1F2421");
  const [batchInput, setBatchInput] = useState(DEFAULT_TABLES.join(", "));

  useEffect(() => {
    if (typeof window !== "undefined") {
      setBaseUrl(window.location.origin);
    }
  }, []);

  const normalizedBaseUrl = baseUrl.trim().replace(/\/+$/, "");

  const singleUrl = useMemo(() => {
    if (!includeTableParam || !singleTable.trim()) {
      return `${normalizedBaseUrl}/menu`;
    }
    return `${normalizedBaseUrl}/menu?meja=${encodeURIComponent(
      singleTable.trim()
    )}`;
  }, [normalizedBaseUrl, includeTableParam, singleTable]);

  const batchTables = useMemo(() => {
    return batchInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
  }, [batchInput]);

  return (
    <div className="min-h-screen bg-[#F8F9F5] text-[#1F2421]">
      {/* Header (Hidden when printing) */}
      <header className="border-b border-[#DCE2D7] bg-white print:hidden">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              aria-label="Kembali ke Beranda"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#DCE2D7] text-[#6B7268] transition-colors hover:border-[#5F7856] hover:text-[#2F3E2E]"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <SekitarLogo size="sm" />
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/menu"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#5F7856] px-4 py-1.5 text-xs font-semibold text-[#5F7856] transition-colors hover:bg-[#5F7856] hover:text-white"
            >
              <QrCode className="h-3.5 w-3.5" />
              Lihat QR Menu
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Controls Panel (Hidden when printing) */}
        <div className="rounded-3xl border border-[#DCE2D7] bg-white p-6 print:hidden">
          <div className="flex flex-col justify-between gap-4 border-b border-[#DCE2D7] pb-5 sm:flex-row sm:items-center">
            <div>
              <span className="inline-block rounded-full border border-[#5F7856]/30 bg-[#F8F9F5] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#5F7856]">
                QR Code Generator
              </span>
              <h1 className="mt-2 font-serif text-2xl font-semibold text-[#1F2421] sm:text-3xl">
                Buat &amp; Cetak QR Menu Meja
              </h1>
              <p className="mt-1 text-sm text-[#6B7268]">
                Generate QR Code otomatis untuk setiap meja agar nomor meja
                langsung terdeteksi saat pelanggan scan.
              </p>
            </div>

            {/* Mode Switch */}
            <div className="inline-flex self-start rounded-full border border-[#DCE2D7] bg-[#F8F9F5] p-1">
              <button
                type="button"
                onClick={() => setMode("single")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  mode === "single"
                    ? "bg-[#5F7856] text-white"
                    : "text-[#6B7268] hover:text-[#1F2421]"
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                Satuan
              </button>
              <button
                type="button"
                onClick={() => setMode("batch")}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  mode === "batch"
                    ? "bg-[#5F7856] text-white"
                    : "text-[#6B7268] hover:text-[#1F2421]"
                }`}
              >
                <Layers className="h-3.5 w-3.5" />
                Semua Meja (Cetak)
              </button>
            </div>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            {/* Base Domain URL */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7268]">
                Domain / Base URL Website
              </label>
              <input
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                placeholder="https://sekitarcoffee.id"
                className="mt-2 w-full rounded-full border border-[#DCE2D7] bg-[#F8F9F5] px-4 py-2.5 text-sm text-[#1F2421] focus:border-[#5F7856] focus:bg-white focus:outline-none"
              />
              <p className="mt-1.5 text-xs text-[#6B7268]">
                Ganti dengan domain asli saat sudah online (misal{" "}
                <code>https://sekitarcoffee.id</code>) sebelum mencetak stiker
                QR.
              </p>
            </div>

            {/* QR Color */}
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7268]">
                Warna QR Code
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setQrColor("#1F2421")}
                  className={`flex items-center justify-center gap-2 rounded-full border py-2.5 text-xs font-semibold ${
                    qrColor === "#1F2421"
                      ? "border-[#1F2421] bg-[#1F2421] text-white"
                      : "border-[#DCE2D7] bg-[#F8F9F5] text-[#1F2421]"
                  }`}
                >
                  <span className="h-3 w-3 rounded-full border border-white/40 bg-[#1F2421]" />
                  Charcoal (Kontras Tinggi)
                </button>
                <button
                  type="button"
                  onClick={() => setQrColor("#2F3E2E")}
                  className={`flex items-center justify-center gap-2 rounded-full border py-2.5 text-xs font-semibold ${
                    qrColor === "#2F3E2E"
                      ? "border-[#2F3E2E] bg-[#2F3E2E] text-white"
                      : "border-[#DCE2D7] bg-[#F8F9F5] text-[#1F2421]"
                  }`}
                >
                  <span className="h-3 w-3 rounded-full border border-white/40 bg-[#2F3E2E]" />
                  Forest Sage
                </button>
              </div>
            </div>

            {/* Mode-Specific Controls */}
            {mode === "single" ? (
              <div className="md:col-span-2 flex flex-wrap items-end gap-4 border-t border-[#DCE2D7] pt-5">
                <div className="flex-1 min-w-[200px]">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7268]">
                    Nomor / Nama Meja
                  </label>
                  <input
                    type="text"
                    value={singleTable}
                    disabled={!includeTableParam}
                    onChange={(e) => setSingleTable(e.target.value)}
                    placeholder="Contoh: 04 atau Outdoor-01"
                    className="mt-2 w-full rounded-full border border-[#DCE2D7] bg-[#F8F9F5] px-4 py-2.5 text-sm text-[#1F2421] disabled:opacity-50 focus:border-[#5F7856] focus:bg-white focus:outline-none"
                  />
                </div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#DCE2D7] bg-[#F8F9F5] px-4 py-2.5 text-xs font-medium text-[#1F2421]">
                  <input
                    type="checkbox"
                    checked={includeTableParam}
                    onChange={(e) => setIncludeTableParam(e.target.checked)}
                    className="accent-[#5F7856]"
                  />
                  Sertakan parameter ?meja=...
                </label>
              </div>
            ) : (
              <div className="md:col-span-2 space-y-3 border-t border-[#DCE2D7] pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7268]">
                    Daftar Nomor Meja (pisahkan dengan koma)
                  </label>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#5F7856] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2F3E2E]"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    Cetak Semua Kartu Meja ({batchTables.length})
                  </button>
                </div>
                <input
                  type="text"
                  value={batchInput}
                  onChange={(e) => setBatchInput(e.target.value)}
                  className="w-full rounded-full border border-[#DCE2D7] bg-[#F8F9F5] px-4 py-2.5 text-sm text-[#1F2421] focus:border-[#5F7856] focus:bg-white focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        {/* Output Preview */}
        <div className="mt-8">
          {mode === "single" ? (
            <div className="mx-auto max-w-sm">
              <QrCard
                url={singleUrl}
                tableLabel={
                  includeTableParam && singleTable.trim()
                    ? `Meja ${singleTable.trim()}`
                    : "QR Menu Utama"
                }
                qrColor={qrColor}
              />
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-2 print:gap-4">
              {batchTables.map((table) => (
                <QrCard
                  key={table}
                  url={`${normalizedBaseUrl}/menu?meja=${encodeURIComponent(
                    table
                  )}`}
                  tableLabel={`Meja ${table}`}
                  qrColor={qrColor}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

