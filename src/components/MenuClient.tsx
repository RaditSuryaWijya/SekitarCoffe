"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Plus,
  Minus,
  ShoppingBag,
  Trash2,
  X,
  Coffee,
  CupSoda,
  CakeSlice,
  Utensils,
  Star,
  ArrowLeft,
  MessageCircle,
  MapPin,
  Clock,
  Check,
} from "lucide-react";
import { SekitarLogo } from "./SekitarLogo";
import { BUSINESS_INFO, getWitaOpenStatus } from "@/data/business";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
  formatRupiah,
} from "@/data/menu";

interface CartItem {
  cartKey: string;
  item: MenuItem;
  temperature?: "Hot" | "Ice";
  sugarLevel?: "Normal" | "Less Sugar";
  iceLevel?: "Normal" | "Less Ice";
  quantity: number;
  note: string;
}

const TABLE_OPTIONS = [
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

function CategoryPlaceholder({ item }: { item: MenuItem }) {
  const toneStyles: Record<MenuItem["accentTone"], string> = {
    coffee: "from-[#6F4E37]/15 via-[#F8F9F5] to-[#6F4E37]/5 text-[#6F4E37]",
    sage: "from-[#5F7856]/15 via-[#F8F9F5] to-[#5F7856]/5 text-[#5F7856]",
    amber: "from-[#B8864B]/15 via-[#F8F9F5] to-[#F8F9F5] text-[#6F4E37]",
    cream: "from-[#DCE2D7]/40 via-[#F8F9F5] to-white text-[#5F7856]",
  };

  const Icon =
    item.category === "Coffee"
      ? Coffee
      : item.category === "Tea & Non-Coffee"
      ? CupSoda
      : item.category === "Dessert"
      ? CakeSlice
      : Utensils;

  return (
    <div
      className={`relative flex h-28 w-28 shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#DCE2D7] bg-gradient-to-br sm:h-32 sm:w-32 ${toneStyles[item.accentTone]}`}
    >
      <Icon className="h-9 w-9 opacity-85" strokeWidth={1.5} />
      <span className="mt-1.5 text-[10px] font-medium uppercase tracking-wider opacity-70">
        {item.category === "Tea & Non-Coffee" ? "Tea & Chill" : item.category}
      </span>
    </div>
  );
}

export function MenuClient() {
  const searchParams = useSearchParams();
  const mejaParam = searchParams.get("meja") ?? "";
  const kategoriParam = searchParams.get("kategori") ?? "";

  const [tableNumber, setTableNumber] = useState<string>(mejaParam || "04");
  const [orderType, setOrderType] = useState<"Dine-in" | "Takeout">("Dine-in");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<"Semua" | MenuCategory>(
    () => {
      if (
        kategoriParam &&
        MENU_CATEGORIES.includes(kategoriParam as "Semua" | MenuCategory)
      ) {
        return kategoriParam as "Semua" | MenuCategory;
      }
      return "Semua";
    }
  );

  // Live WITA status
  const [witaStatus, setWitaStatus] = useState<{
    isOpen: boolean;
    label: string;
    todayHours: string;
    witaTimeString: string;
  } | null>(null);

  useEffect(() => {
    setWitaStatus(getWitaOpenStatus());
    const timer = setInterval(() => {
      setWitaStatus(getWitaOpenStatus());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (mejaParam) {
      setTableNumber(mejaParam);
      setOrderType("Dine-in");
    }
  }, [mejaParam]);

  // Cart state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Variant modal state
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [tempChoice, setTempChoice] = useState<"Hot" | "Ice">("Ice");
  const [sugarChoice, setSugarChoice] = useState<"Normal" | "Less Sugar">(
    "Normal"
  );
  const [iceChoice, setIceChoice] = useState<"Normal" | "Less Ice">("Normal");
  const [itemNote, setItemNote] = useState("");

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "Semua" || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const totalItems = useMemo(
    () => cart.reduce((acc, c) => acc + c.quantity, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => cart.reduce((acc, c) => acc + c.item.price * c.quantity, 0),
    [cart]
  );

  function handleOpenVariantOrAdd(item: MenuItem) {
    if (
      item.hasTemperatureOption ||
      item.hasSugarLevel ||
      item.hasIceLevel
    ) {
      setSelectedItem(item);
      setTempChoice(item.hasTemperatureOption ? "Ice" : "Ice");
      setSugarChoice("Normal");
      setIceChoice("Normal");
      setItemNote("");
      return;
    }

    addToCart({
      item,
      note: "",
    });
  }

  function addToCart(params: {
    item: MenuItem;
    temperature?: "Hot" | "Ice";
    sugarLevel?: "Normal" | "Less Sugar";
    iceLevel?: "Normal" | "Less Ice";
    note: string;
  }) {
    const { item, temperature, sugarLevel, iceLevel, note } = params;
    const keyParts = [
      item.id,
      temperature ?? "-",
      sugarLevel ?? "-",
      iceLevel ?? "-",
      note.trim(),
    ];
    const cartKey = keyParts.join("|");

    setCart((prev) => {
      const existing = prev.find((c) => c.cartKey === cartKey);
      if (existing) {
        return prev.map((c) =>
          c.cartKey === cartKey ? { ...c, quantity: c.quantity + 1 } : c
        );
      }
      return [
        ...prev,
        {
          cartKey,
          item,
          temperature,
          sugarLevel,
          iceLevel,
          quantity: 1,
          note: note.trim(),
        },
      ];
    });
  }

  function confirmVariantAdd() {
    if (!selectedItem) return;
    const effectiveTemp = selectedItem.hasTemperatureOption
      ? tempChoice
      : undefined;
    const effectiveSugar = selectedItem.hasSugarLevel ? sugarChoice : undefined;
    const effectiveIce =
      selectedItem.hasIceLevel && effectiveTemp !== "Hot"
        ? iceChoice
        : undefined;

    addToCart({
      item: selectedItem,
      temperature: effectiveTemp,
      sugarLevel: effectiveSugar,
      iceLevel: effectiveIce,
      note: itemNote,
    });
    setSelectedItem(null);
  }

  function updateQuantity(cartKey: string, delta: number) {
    setCart((prev) =>
      prev
        .map((c) =>
          c.cartKey === cartKey ? { ...c, quantity: c.quantity + delta } : c
        )
        .filter((c) => c.quantity > 0)
    );
  }

  function updateCartItemNote(cartKey: string, note: string) {
    setCart((prev) =>
      prev.map((c) => (c.cartKey === cartKey ? { ...c, note } : c))
    );
  }

  function buildWhatsAppCheckoutUrl() {
    const lines: string[] = [
      `Halo *SEKITAR COFFEE AND CHILL*! Saya mau pesan via QR Menu:`,
      ``,
      `*Layanan:* ${orderType}`,
      orderType === "Dine-in"
        ? `*Nomor Meja:* ${tableNumber || "-"}`
        : `*Catatan:* Ambil di kasir (Takeout)`,
      ``,
      `*Detail Pesanan:*`,
    ];

    cart.forEach((c, idx) => {
      const variants = [c.temperature, c.sugarLevel, c.iceLevel]
        .filter(Boolean)
        .join(", ");
      const variantText = variants ? ` (${variants})` : "";
      lines.push(
        `${idx + 1}. ${c.item.name}${variantText} x${c.quantity} — ${formatRupiah(
          c.item.price * c.quantity
        )}`
      );
      if (c.note.trim()) {
        lines.push(`   _Catatan: ${c.note.trim()}_`);
      }
    });

    lines.push(``);
    lines.push(`*Estimasi Total:* ${formatRupiah(totalPrice)}`);
    lines.push(`Terima kasih!`);

    return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;
  }

  return (
    <div className="min-h-screen bg-[#F8F9F5] pb-28 text-[#1F2421]">
      {/* 1. HEADER RINGKAS */}
      <header className="border-b border-[#DCE2D7] bg-white">
        <div className="mx-auto max-w-3xl px-4 py-4">
          <div className="flex items-center justify-between gap-3">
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

            {/* Live WITA Status */}
            {witaStatus ? (
              <div
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                  witaStatus.isOpen
                    ? "border-[#5F7856]/40 bg-[#5F7856]/10 text-[#2F3E2E]"
                    : "border-[#6F4E37]/30 bg-[#6F4E37]/10 text-[#6F4E37]"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    witaStatus.isOpen ? "bg-[#5F7856]" : "bg-[#6F4E37]"
                  }`}
                />
                {witaStatus.label}
              </div>
            ) : (
              <div className="h-6 w-24 animate-pulse rounded-full bg-[#DCE2D7]/50" />
            )}
          </div>

          {/* Info Bar: Meja & Jam WITA */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCE2D7] bg-[#F8F9F5] px-4 py-3">
            <div className="flex items-center gap-2 text-xs text-[#6B7268]">
              <Clock className="h-3.5 w-3.5 text-[#5F7856]" />
              <span>
                {witaStatus
                  ? `${witaStatus.witaTimeString} • Buka ${witaStatus.todayHours}`
                  : "Senin–Sabtu 17.00–23.00 WITA"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6B7268]">
                <MapPin className="h-3.5 w-3.5 text-[#5F7856]" />
                Meja:
              </span>
              <select
                aria-label="Pilih Nomor Meja"
                value={
                  TABLE_OPTIONS.includes(tableNumber) ? tableNumber : "custom"
                }
                onChange={(e) => {
                  if (e.target.value !== "custom") {
                    setTableNumber(e.target.value);
                  }
                }}
                className="rounded-full border border-[#5F7856]/40 bg-white px-3 py-1 text-xs font-semibold text-[#2F3E2E] focus:border-[#5F7856] focus:outline-none"
              >
                {!TABLE_OPTIONS.includes(tableNumber) && tableNumber && (
                  <option value="custom">Meja {tableNumber}</option>
                )}
                {TABLE_OPTIONS.map((num) => (
                  <option key={num} value={num}>
                    Meja {num}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      {/* 2. PENCARIAN & FILTER STICKY */}
      <div className="sticky top-0 z-30 border-b border-[#DCE2D7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-3xl space-y-3 px-4 py-3">
          {/* Search Input */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7268]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari Caffè Latte, Matcha, atau camilan..."
              className="w-full rounded-full border border-[#DCE2D7] bg-[#F8F9F5] py-2.5 pl-10 pr-9 text-sm text-[#1F2421] placeholder:text-[#6B7268] focus:border-[#5F7856] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Hapus pencarian"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7268] hover:text-[#1F2421]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Pill Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? "bg-[#5F7856] text-white"
                      : "border border-[#DCE2D7] bg-white text-[#6B7268] hover:border-[#5F7856] hover:text-[#2F3E2E]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. DAFTAR MENU */}
      <main className="mx-auto max-w-3xl px-4 py-6">
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-[#DCE2D7] bg-white p-10 text-center">
            <p className="font-serif text-lg font-semibold text-[#1F2421]">
              Menu tidak ditemukan
            </p>
            <p className="mt-1 text-sm text-[#6B7268]">
              Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("Semua");
              }}
              className="mt-4 rounded-full bg-[#5F7856] px-5 py-2 text-xs font-semibold text-white"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-3xl border border-[#DCE2D7] bg-white p-4 transition-colors hover:border-[#5F7856]/60"
              >
                <CategoryPlaceholder item={item} />

                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          item.category === "Coffee"
                            ? "bg-[#6F4E37]/10 text-[#6F4E37]"
                            : "bg-[#5F7856]/10 text-[#5F7856]"
                        }`}
                      >
                        {item.category}
                      </span>
                      {(item.isFavorite || item.badge) && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#2F3E2E] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                          <Star className="h-2.5 w-2.5 fill-white" />
                          {item.badge ?? "Favorit"}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-1.5 font-serif text-base font-semibold text-[#1F2421] sm:text-lg">
                      {item.name}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#6B7268] sm:text-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#1F2421] sm:text-base">
                      {formatRupiah(item.price)}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleOpenVariantOrAdd(item)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#5F7856] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2F3E2E]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Tambah
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* VARIANT PICKER MODAL */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4">
          <div className="w-full max-w-md rounded-t-3xl border border-[#DCE2D7] bg-white p-6 shadow-xl sm:rounded-3xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5F7856]">
                  {selectedItem.category}
                </span>
                <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#1F2421]">
                  {selectedItem.name}
                </h3>
                <p className="mt-1 text-sm font-bold text-[#6F4E37]">
                  {formatRupiah(selectedItem.price)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="rounded-full border border-[#DCE2D7] p-1.5 text-[#6B7268] hover:text-[#1F2421]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {selectedItem.hasTemperatureOption && (
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7268]">
                    Suhu Penyajian
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {(["Ice", "Hot"] as const).map((temp) => (
                      <button
                        key={temp}
                        type="button"
                        onClick={() => setTempChoice(temp)}
                        className={`flex items-center justify-center gap-1.5 rounded-full border py-2 text-xs font-semibold transition-colors ${
                          tempChoice === temp
                            ? "border-[#5F7856] bg-[#5F7856] text-white"
                            : "border-[#DCE2D7] bg-[#F8F9F5] text-[#1F2421]"
                        }`}
                      >
                        {tempChoice === temp && <Check className="h-3.5 w-3.5" />}
                        {temp === "Ice" ? "Dingin (Ice)" : "Panas (Hot)"}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedItem.hasSugarLevel && (
                <div>
                  <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7268]">
                    Level Gula
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    {(["Normal", "Less Sugar"] as const).map((lvl) => (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setSugarChoice(lvl)}
                        className={`flex items-center justify-center gap-1.5 rounded-full border py-2 text-xs font-semibold transition-colors ${
                          sugarChoice === lvl
                            ? "border-[#5F7856] bg-[#5F7856] text-white"
                            : "border-[#DCE2D7] bg-[#F8F9F5] text-[#1F2421]"
                        }`}
                      >
                        {sugarChoice === lvl && <Check className="h-3.5 w-3.5" />}
                        {lvl}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {selectedItem.hasIceLevel &&
                (!selectedItem.hasTemperatureOption || tempChoice === "Ice") && (
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7268]">
                      Level Es
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2.5">
                      {(["Normal", "Less Ice"] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setIceChoice(lvl)}
                          className={`flex items-center justify-center gap-1.5 rounded-full border py-2 text-xs font-semibold transition-colors ${
                            iceChoice === lvl
                              ? "border-[#5F7856] bg-[#5F7856] text-white"
                              : "border-[#DCE2D7] bg-[#F8F9F5] text-[#1F2421]"
                          }`}
                        >
                          {iceChoice === lvl && (
                            <Check className="h-3.5 w-3.5" />
                          )}
                          {lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-[#6B7268]">
                  Catatan Tambahan (Opsional)
                </label>
                <input
                  type="text"
                  value={itemNote}
                  onChange={(e) => setItemNote(e.target.value)}
                  placeholder="Contoh: Extra shot / sedikit es"
                  className="mt-2 w-full rounded-full border border-[#DCE2D7] bg-[#F8F9F5] px-4 py-2 text-xs text-[#1F2421] placeholder:text-[#6B7268] focus:border-[#5F7856] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={confirmVariantAdd}
              className="mt-6 w-full rounded-full bg-[#5F7856] py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2F3E2E]"
            >
              Tambahkan ke Keranjang • {formatRupiah(selectedItem.price)}
            </button>
          </div>
        </div>
      )}

      {/* 4. FLOATING SUMMARY BAR */}
      {totalItems > 0 && (
        <div className="fixed bottom-4 left-0 right-0 z-40 px-4">
          <div className="mx-auto max-w-3xl">
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="flex w-full items-center justify-between rounded-full bg-[#2F3E2E] px-5 py-3.5 text-white shadow-lg transition-transform hover:scale-[1.01]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#5F7856]">
                  <ShoppingBag className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <p className="text-xs font-medium text-white/80">
                    {totalItems} item •{" "}
                    {orderType === "Dine-in"
                      ? `Meja ${tableNumber}`
                      : "Takeout"}
                  </p>
                  <p className="text-sm font-bold">{formatRupiah(totalPrice)}</p>
                </div>
              </div>
              <span className="rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#2F3E2E]">
                Lihat Pesanan
              </span>
            </button>
          </div>
        </div>
      )}

      {/* CART & CHECKOUT DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 sm:items-center sm:p-4">
          <div className="flex max-h-[90vh] w-full max-w-lg flex-col rounded-t-3xl border border-[#DCE2D7] bg-white shadow-2xl sm:rounded-3xl">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#DCE2D7] px-6 py-4">
              <div>
                <h3 className="font-serif text-lg font-semibold text-[#1F2421]">
                  Ringkasan Pesanan
                </h3>
                <p className="text-xs text-[#6B7268]">
                  Pesanan akan dikirim langsung ke WhatsApp kasir Sekitar
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="rounded-full border border-[#DCE2D7] p-1.5 text-[#6B7268] hover:text-[#1F2421]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {/* Dine-in / Takeout & Table */}
              <div className="rounded-2xl border border-[#DCE2D7] bg-[#F8F9F5] p-4 space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {(["Dine-in", "Takeout"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setOrderType(type)}
                      className={`rounded-full py-2 text-xs font-semibold transition-colors ${
                        orderType === type
                          ? "bg-[#5F7856] text-white"
                          : "border border-[#DCE2D7] bg-white text-[#6B7268]"
                      }`}
                    >
                      {type === "Dine-in" ? "Dine-in (Makan di Tempat)" : "Takeout (Bawa Pulang)"}
                    </button>
                  ))}
                </div>

                {orderType === "Dine-in" && (
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs font-medium text-[#6B7268]">
                      Nomor Meja Anda
                    </span>
                    <input
                      type="text"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      placeholder="Contoh: 04"
                      className="w-28 rounded-full border border-[#5F7856]/40 bg-white px-3 py-1 text-center text-xs font-semibold text-[#1F2421] focus:border-[#5F7856] focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Cart Items */}
              {cart.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#6B7268]">
                  Keranjang masih kosong. Yuk pilih kopi atau camilan dulu!
                </p>
              ) : (
                <div className="space-y-4">
                  {cart.map((c) => {
                    const variants = [
                      c.temperature,
                      c.sugarLevel,
                      c.iceLevel,
                    ]
                      .filter(Boolean)
                      .join(" • ");

                    return (
                      <div
                        key={c.cartKey}
                        className="rounded-2xl border border-[#DCE2D7] p-4"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h4 className="font-serif text-sm font-semibold text-[#1F2421]">
                              {c.item.name}
                            </h4>
                            {variants && (
                              <p className="mt-0.5 text-xs text-[#5F7856]">
                                {variants}
                              </p>
                            )}
                            <p className="mt-1 text-xs font-semibold text-[#6F4E37]">
                              {formatRupiah(c.item.price * c.quantity)}
                            </p>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => updateQuantity(c.cartKey, -1)}
                              aria-label="Kurangi jumlah"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#DCE2D7] text-[#1F2421] hover:bg-[#F8F9F5]"
                            >
                              {c.quantity === 1 ? (
                                <Trash2 className="h-3.5 w-3.5 text-[#6F4E37]" />
                              ) : (
                                <Minus className="h-3.5 w-3.5" />
                              )}
                            </button>
                            <span className="w-5 text-center text-xs font-semibold">
                              {c.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(c.cartKey, 1)}
                              aria-label="Tambah jumlah"
                              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#5F7856] bg-[#5F7856] text-white"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>

                        <input
                          type="text"
                          value={c.note}
                          onChange={(e) =>
                            updateCartItemNote(c.cartKey, e.target.value)
                          }
                          placeholder="Tambah catatan untuk item ini..."
                          className="mt-3 w-full rounded-full border border-[#DCE2D7] bg-[#F8F9F5] px-3.5 py-1.5 text-xs text-[#1F2421] placeholder:text-[#6B7268] focus:border-[#5F7856] focus:bg-white focus:outline-none"
                        />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#DCE2D7] bg-white px-6 py-4 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#6B7268]">Estimasi Total</span>
                  <span className="font-serif text-lg font-bold text-[#1F2421]">
                    {formatRupiah(totalPrice)}
                  </span>
                </div>

                <a
                  href={buildWhatsAppCheckoutUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#5F7856] py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#2F3E2E]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Pesan via WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

