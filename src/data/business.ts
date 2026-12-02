export const BUSINESS_INFO = {
  name: "SEKITAR COFFEE AND CHILL",
  shortName: "SEKITAR",
  tagline: "Coffee & Chill • Ujung KTC, Taliwang",
  description:
    "Ingin merasakan nongkrong yang santai dan seru ditambah lagi kopi yang disuguhkan nikmat? Sekitar akan memberikan anda pengalaman itu semua, jadi ayo nongkrong dan ngopi di Sekitar.",
  rating: "5.0",
  reviewCount: 41,
  priceRange: "Rp 25.000 – Rp 50.000",
  address:
    "Ujung KTC, Kec. Taliwang, Kabupaten Sumbawa Barat, Nusa Tenggara Bar. 84452",
  shortAddress: "Ujung KTC, Kec. Taliwang, Sumbawa Barat",
  coordinates: {
    lat: -8.7617548,
    lng: 116.8508761,
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=-8.7617548,116.8508761",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=-8.7617548,116.8508761&z=16&output=embed",
  whatsappNumber: "6285333725915",
  whatsappDisplay: "+62 853-3372-5915",
  social: {
    instagram: "https://instagram.com/sekitarcoffeeandchill",
    tiktok: "https://tiktok.com/@sekitarcoffeeandchill",
  },
  services: ["Dine-in (Table Service)", "Takeout", "Delivery"],
  hours: [
    { day: "Senin", hours: "17.00 – 23.00 WITA", isSunday: false },
    { day: "Selasa", hours: "17.00 – 23.00 WITA", isSunday: false },
    { day: "Rabu", hours: "17.00 – 23.00 WITA", isSunday: false },
    { day: "Kamis", hours: "17.00 – 23.00 WITA", isSunday: false },
    { day: "Jumat", hours: "17.00 – 23.00 WITA", isSunday: false },
    { day: "Sabtu", hours: "17.00 – 23.00 WITA", isSunday: false },
    { day: "Minggu", hours: "16.30 – 23.00 WITA", isSunday: true },
  ],
  reviews: [
    {
      author: "Rizky Pratama",
      rating: 5,
      tag: "Local Guide • Google Maps",
      quote:
        "Caffè Latte-nya juara! Creamy dan kopinya berasa pas banget. Tempatnya tenang, adem, cocok buat nongkrong sore sampai malam di Taliwang.",
    },
    {
      author: "Dinda Amalia",
      rating: 5,
      tag: "Pengunjung • Google Maps",
      quote:
        "Rekomendasi tempat ngopi terbaik di area KTC Taliwang. Parkiran luas dan gratis, colokan aman buat kerja pakai laptop, pelayanannya juga ramah banget.",
    },
    {
      author: "Fajar Hidayat",
      rating: 5,
      tag: "Pengunjung • Google Maps",
      quote:
        "Pilihan teh dan camilannya banyak, bukan cuma kopinya yang enak. Suasananya cozy dan santai buat ngumpul bareng teman atau keluarga.",
    },
  ],
};

/**
 * Mengecek status buka/tutup kafe secara otomatis berdasarkan waktu WITA (Asia/Makassar, UTC+8).
 * Senin–Sabtu: 17.00 – 23.00 WITA
 * Minggu: 16.30 – 23.00 WITA
 */
export function getWitaOpenStatus(): {
  isOpen: boolean;
  label: string;
  todayHours: string;
  witaTimeString: string;
} {
  const now = new Date();
  const witaFormatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Makassar",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = witaFormatter.formatToParts(now);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "0");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");

  const currentMinutes = (hour === 24 ? 0 : hour) * 60 + minute;
  const isSunday = weekday === "Sun";
  const openMinutes = isSunday ? 16 * 60 + 30 : 17 * 60; // 16:30 atau 17:00
  const closeMinutes = 23 * 60; // 23:00

  const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
  const todayHours = isSunday ? "16.30 – 23.00 WITA" : "17.00 – 23.00 WITA";

  const pad = (n: number) => String(n).padStart(2, "0");
  const witaTimeString = `${pad(hour === 24 ? 0 : hour)}.${pad(minute)} WITA`;

  return {
    isOpen,
    label: isOpen ? "Buka Sekarang" : "Sedang Tutup",
    todayHours,
    witaTimeString,
  };
}

