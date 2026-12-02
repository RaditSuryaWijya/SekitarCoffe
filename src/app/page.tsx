import React from "react";
import Link from "next/link";
import {
  Coffee,
  CupSoda,
  CakeSlice,
  Utensils,
  Laptop,
  Sparkles,
  Car,
  Users,
  MapPin,
  Clock,
  Star,
  ArrowUpRight,
  Phone,
  CheckCircle2,
  Navigation,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { SekitarEmblem, SekitarLogo } from "@/components/SekitarLogo";
import { BUSINESS_INFO } from "@/data/business";

const MENU_HIGHLIGHTS = [
  {
    title: "Signature Coffee & Caffè Latte",
    category: "Coffee",
    price: "Rp 25.000 – Rp 35.000",
    description:
      "Caffè Latte favorit pengunjung, Es Kopi Susu Sekitar dengan gula aren, hingga Americano yang bersih dan nikmat.",
    icon: Coffee,
    accent: "text-[#6F4E37] bg-[#6F4E37]/10 border-[#6F4E37]/20",
    href: "/menu?kategori=Coffee",
  },
  {
    title: "Great Tea Selection",
    category: "Tea & Non-Coffee",
    price: "Rp 25.000 – Rp 32.000",
    description:
      "Artisan Matcha Latte, Lychee Earl Grey Iced Tea, hingga Chamomile Honey Infusion untuk suasana sore yang tenang.",
    icon: CupSoda,
    accent: "text-[#5F7856] bg-[#5F7856]/10 border-[#5F7856]/20",
    href: "/menu?kategori=Tea+%26+Non-Coffee",
  },
  {
    title: "Dessert",
    category: "Sweet Treats",
    price: "Rp 30.000 – Rp 35.000",
    description:
      "Basque Burnt Cheesecake yang lumer, Classic Espresso Tiramisu, dan Crispy Croffle sebagai teman ngopi.",
    icon: CakeSlice,
    accent: "text-[#6F4E37] bg-[#6F4E37]/10 border-[#6F4E37]/20",
    href: "/menu?kategori=Dessert",
  },
  {
    title: "Quick Bites",
    category: "Camilan & Share",
    price: "Rp 25.000 – Rp 45.000",
    description:
      "Sekitar Chill Platter untuk ramai-ramai, Crispy Herb Fries, Chicken Toast, dan camilan hangat lainnya.",
    icon: Utensils,
    accent: "text-[#5F7856] bg-[#5F7856]/10 border-[#5F7856]/20",
    href: "/menu?kategori=Quick+Bites",
  },
];

const FACILITIES = [
  {
    title: "WFC & Laptop-Friendly",
    description:
      "Suasana tenang, meja nyaman, dan kondusif untuk kerja pakai laptop, nugas, atau solo dining dengan santai.",
    icon: Laptop,
  },
  {
    title: "Cozy & Quiet Vibes",
    description:
      "Nuansa kedai kopi sore hingga malam yang casual, adem, bersih, dan trendy di kawasan Ujung KTC Taliwang.",
    icon: Sparkles,
  },
  {
    title: "Parkir Gratis Luas",
    description:
      "Tersedia area parkir gratis yang luas serta parkir tepi jalan yang aman, dilengkapi fasilitas toilet yang bersih.",
    icon: Car,
  },
  {
    title: "Ramah Grup & Keluarga",
    description:
      "Nyaman untuk nongkrong grup, mahasiswa, ramah anak & keluarga, dengan layanan Dine-in (table service), Takeout, dan Delivery.",
    icon: Users,
  },
];

export default function HomePage() {
  const waReservationUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo Sekitar Coffee & Chill, saya ingin reservasi meja / pesan delivery."
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#1F2421]">
      <Navbar />

      <main className="flex-1">
        {/* 1. HERO SECTION */}
        <section
          id="tentang"
          className="relative overflow-hidden border-b border-[#DCE2D7] bg-[#F8F9F5]"
        >
          {/* Subtle decorative botanical rings */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full border border-[#5F7856]/15" />
          <div className="pointer-events-none absolute -left-16 bottom-0 h-64 w-64 rounded-full border border-[#6F4E37]/10" />

          <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-7">
              <div className="mb-6 inline-flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5F7856]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2F3E2E]">
                  <Star className="h-3.5 w-3.5 fill-[#5F7856] text-[#5F7856]" />
                  {BUSINESS_INFO.rating} di Google Maps ({BUSINESS_INFO.reviewCount}{" "}
                  ulasan)
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE2D7] bg-white px-3.5 py-1.5 text-xs font-medium text-[#6B7268]">
                  <MapPin className="h-3.5 w-3.5 text-[#5F7856]" />
                  Ujung KTC, Taliwang
                </span>
              </div>

              <h1 className="font-serif text-4xl font-semibold tracking-tight text-[#1F2421] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
                Nongkrong Santai,{" "}
                <span className="text-[#5F7856]">Kopi Nikmat</span> di Setiap
                Senja Taliwang.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6B7268] sm:text-lg">
                &ldquo;{BUSINESS_INFO.description}&rdquo;
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#5F7856] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2F3E2E]"
                >
                  <Navigation className="h-4 w-4" strokeWidth={1.75} />
                  Petunjuk Arah
                </a>
                <a
                  href={waReservationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#5F7856] bg-white px-6 py-3 text-sm font-semibold text-[#2F3E2E] transition-colors hover:bg-[#5F7856]/5"
                >
                  <Phone className="h-4 w-4 text-[#5F7856]" strokeWidth={1.75} />
                  Reservasi / WhatsApp
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#6B7268]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5F7856]" />
                  Kisaran {BUSINESS_INFO.priceRange} / orang
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5F7856]" />
                  Dine-in, Takeout &amp; Delivery
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#5F7856]" />
                  Buka Sore – Malam (WITA)
                </span>
              </div>
            </div>

            {/* Right Visual Capsule Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm rounded-[2.5rem] border border-[#DCE2D7] bg-white p-7 shadow-sm">
                <div className="flex items-center justify-between border-b border-[#DCE2D7] pb-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5F7856]">
                      Sekitar Atmosphere
                    </p>
                    <p className="mt-1 font-serif text-lg font-semibold text-[#1F2421]">
                      Sore hingga Malam
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#DCE2D7] bg-[#F8F9F5]">
                    <SekitarEmblem className="h-9 w-6" />
                  </div>
                </div>

                <div className="my-6 flex flex-col items-center justify-center rounded-3xl border border-[#DCE2D7] bg-[#F8F9F5] px-6 py-8 text-center">
                  <SekitarEmblem className="h-28 w-20" />
                  <p className="mt-4 font-serif text-base font-medium text-[#1F2421]">
                    SEKITAR COFFEE AND CHILL
                  </p>
                  <p className="mt-1 text-xs text-[#6B7268]">
                    Ujung KTC • Sumbawa Barat
                  </p>
                </div>

                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7268]">Senin – Sabtu</span>
                    <span className="font-medium text-[#1F2421]">
                      17.00 – 23.00 WITA
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6B7268]">Minggu</span>
                    <span className="font-medium text-[#1F2421]">
                      16.30 – 23.00 WITA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. MENU HIGHLIGHTS */}
        <section id="menu-unggulan" className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full border border-[#5F7856]/30 bg-[#F8F9F5] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#5F7856]">
                  Menu Unggulan
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
                  Pilihan Kopi, Teh &amp; Teman Santai
                </h2>
                <p className="mt-2 max-w-xl text-sm text-[#6B7268] sm:text-base">
                  Racikan nikmat dengan harga ramah di kisaran{" "}
                  <span className="font-semibold text-[#1F2421]">
                    {BUSINESS_INFO.priceRange}
                  </span>{" "}
                  per orang.
                </p>
              </div>
              <Link
                href="/menu"
                className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#5F7856] px-5 py-2.5 text-sm font-medium text-[#5F7856] transition-colors hover:bg-[#5F7856] hover:text-white sm:self-auto"
              >
                Lihat Semua Menu
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MENU_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group flex flex-col justify-between rounded-3xl border border-[#DCE2D7] bg-white p-6 transition-all hover:border-[#5F7856] hover:bg-[#F8F9F5]/60"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-full border ${item.accent}`}
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </div>
                        <span className="rounded-full border border-[#DCE2D7] bg-[#F8F9F5] px-3 py-1 text-[11px] font-medium text-[#6B7268]">
                          {item.category}
                        </span>
                      </div>

                      <h3 className="mt-5 font-serif text-xl font-semibold text-[#1F2421] group-hover:text-[#2F3E2E]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#6B7268]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#DCE2D7] pt-4 text-xs font-semibold">
                      <span className="text-[#6F4E37]">{item.price}</span>
                      <span className="inline-flex items-center gap-1 text-[#5F7856] group-hover:translate-x-0.5 transition-transform">
                        Pesan <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. SUASANA & FASILITAS */}
        <section
          id="fasilitas"
          className="border-y border-[#DCE2D7] bg-[#F8F9F5] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-[#5F7856]/30 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#5F7856]">
                Suasana &amp; Fasilitas
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
                Ruang Nyaman untuk Kerja, Ngobrol, dan Berkumpul
              </h2>
              <p className="mt-2 text-sm text-[#6B7268] sm:text-base">
                Dirancang agar tetap tenang untuk fokus bekerja, namun hangat
                dan seru untuk nongkrong bersama teman maupun keluarga.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {FACILITIES.map((facility) => {
                const Icon = facility.icon;
                return (
                  <div
                    key={facility.title}
                    className="rounded-3xl border border-[#DCE2D7] bg-white p-6"
                  >
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#5F7856]/30 bg-[#F8F9F5] text-[#5F7856]">
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-5 font-serif text-lg font-semibold text-[#1F2421]">
                      {facility.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B7268]">
                      {facility.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. ULASAN PENGUNJUNG */}
        <section className="bg-white py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#5F7856]/30 bg-[#F8F9F5] px-3.5 py-1 text-xs font-semibold text-[#2F3E2E]">
                  <Star className="h-3.5 w-3.5 fill-[#5F7856] text-[#5F7856]" />
                  Rating {BUSINESS_INFO.rating} / 5.0 • {BUSINESS_INFO.reviewCount}{" "}
                  Ulasan Google Maps
                </div>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F2421] sm:text-4xl">
                  Kata Mereka Tentang Sekitar
                </h2>
              </div>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#DCE2D7] px-5 py-2.5 text-sm font-medium text-[#1F2421] transition-colors hover:border-[#5F7856] hover:text-[#5F7856] sm:self-auto"
              >
                Lihat di Google Maps
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {BUSINESS_INFO.reviews.map((review) => (
                <div
                  key={review.author}
                  className="flex flex-col justify-between rounded-3xl border border-[#DCE2D7] bg-[#F8F9F5]/50 p-6"
                >
                  <div>
                    <div className="flex items-center gap-1 text-[#5F7856]">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#5F7856] text-[#5F7856]"
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-[#1F2421]">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#DCE2D7] pt-4">
                    <p className="font-serif text-sm font-semibold text-[#1F2421]">
                      {review.author}
                    </p>
                    <p className="text-xs text-[#6B7268]">{review.tag}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. LOKASI, JAM BUKA & KONTAK */}
        <section
          id="lokasi"
          className="border-t border-[#DCE2D7] bg-[#F8F9F5] py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12">
              {/* Left Info Column */}
              <div className="space-y-6 lg:col-span-5">
                <div>
                  <span className="inline-block rounded-full border border-[#5F7856]/30 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#5F7856]">
                    Lokasi &amp; Jam Buka
                  </span>
                  <h2 className="mt-3 font-serif text-3xl font-semibold text-[#1F2421]">
                    Mampir ke Sekitar Yuk!
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B7268]">
                    {BUSINESS_INFO.address}
                  </p>
                </div>

                {/* Opening Hours Table */}
                <div className="rounded-3xl border border-[#DCE2D7] bg-white p-6">
                  <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#1F2421]">
                    <Clock className="h-4 w-4 text-[#5F7856]" strokeWidth={1.75} />
                    Jam Operasional (WITA)
                  </div>
                  <div className="divide-y divide-[#DCE2D7]/60 text-sm">
                    {BUSINESS_INFO.hours.map((item) => (
                      <div
                        key={item.day}
                        className="flex items-center justify-between py-2"
                      >
                        <span
                          className={
                            item.isSunday
                              ? "font-medium text-[#5F7856]"
                              : "text-[#6B7268]"
                          }
                        >
                          {item.day}
                        </span>
                        <span className="font-medium text-[#1F2421]">
                          {item.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Contact & Social Actions */}
                <div className="flex flex-col gap-3">
                  <a
                    href={waReservationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#5F7856] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2F3E2E]"
                  >
                    <Phone className="h-4 w-4" strokeWidth={1.75} />
                    WhatsApp Reservasi &amp; Delivery ({BUSINESS_INFO.whatsappDisplay})
                  </a>

                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={BUSINESS_INFO.social.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DCE2D7] bg-white px-4 py-2.5 text-xs font-semibold text-[#1F2421] transition-colors hover:border-[#5F7856] hover:text-[#5F7856]"
                    >
                      Instagram
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={BUSINESS_INFO.social.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DCE2D7] bg-white px-4 py-2.5 text-xs font-semibold text-[#1F2421] transition-colors hover:border-[#5F7856] hover:text-[#5F7856]"
                    >
                      TikTok
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Map Embed */}
              <div className="lg:col-span-7">
                <div className="h-full min-h-[380px] overflow-hidden rounded-3xl border border-[#DCE2D7] bg-white p-2">
                  <iframe
                    title="Peta Lokasi SEKITAR COFFEE AND CHILL"
                    src={BUSINESS_INFO.googleMapsEmbedUrl}
                    className="h-full min-h-[364px] w-full rounded-2xl border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 6. FOOTER */}
      <footer className="border-t border-[#DCE2D7] bg-white py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="space-y-2">
            <SekitarLogo size="sm" />
            <p className="text-xs text-[#6B7268]">
              {BUSINESS_INFO.address}
            </p>
            <p className="text-xs text-[#6B7268]">
              Senin–Sabtu (17.00–23.00 WITA) • Minggu (16.30–23.00 WITA)
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 sm:items-end">
            <p className="text-xs text-[#6B7268]">
              © {new Date().getFullYear()} SEKITAR COFFEE AND CHILL. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

