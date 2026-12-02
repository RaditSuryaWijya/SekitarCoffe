/**
 * DATA MENU SEKITAR COFFEE AND CHILL
 * -----------------------------------
 * Pemilik dapat dengan mudah menambah, mengubah harga, atau menandai item favorit
 * langsung di file ini tanpa perlu mengubah komponen UI.
 */

export type MenuCategory =
  | "Coffee"
  | "Tea & Non-Coffee"
  | "Dessert"
  | "Quick Bites";

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  isFavorite?: boolean;
  hasTemperatureOption?: boolean; // Hot / Ice
  hasSugarLevel?: boolean; // Normal / Less Sugar
  hasIceLevel?: boolean; // Normal / Less Ice (saat pilih Ice)
  badge?: string;
  accentTone: "coffee" | "sage" | "cream" | "amber";
}

export const MENU_CATEGORIES: ("Semua" | MenuCategory)[] = [
  "Semua",
  "Coffee",
  "Tea & Non-Coffee",
  "Dessert",
  "Quick Bites",
];

export const MENU_ITEMS: MenuItem[] = [
  // === COFFEE ===
  {
    id: "caffe-latte",
    name: "Caffè Latte",
    category: "Coffee",
    price: 28000,
    description:
      "Espresso double shot berpadu susu segar yang lembut dan creamy. Menu paling favorit pengunjung Sekitar.",
    isFavorite: true,
    badge: "Favorit",
    hasTemperatureOption: true,
    hasSugarLevel: true,
    hasIceLevel: true,
    accentTone: "coffee",
  },
  {
    id: "kopi-susu-sekitar",
    name: "Es Kopi Susu Sekitar",
    category: "Coffee",
    price: 26000,
    description:
      "Racikan khas Sekitar dengan espresso house blend, susu segar, dan gula aren organik Sumbawa.",
    isFavorite: true,
    badge: "Signature",
    hasTemperatureOption: true,
    hasSugarLevel: true,
    hasIceLevel: true,
    accentTone: "coffee",
  },
  {
    id: "caramel-macchiato",
    name: "Caramel Macchiato",
    category: "Coffee",
    price: 32000,
    description:
      "Perpaduan espresso, steamed milk, sirup vanilla, dan saus karamel manis yang seimbang.",
    hasTemperatureOption: true,
    hasSugarLevel: true,
    hasIceLevel: true,
    accentTone: "coffee",
  },
  {
    id: "americano",
    name: "Classic Americano",
    category: "Coffee",
    price: 25000,
    description:
      "Espresso murni dengan air mineral dingin atau panas. Ringan, bersih, dan menyegarkan untuk teman kerja.",
    hasTemperatureOption: true,
    hasSugarLevel: false,
    hasIceLevel: true,
    accentTone: "coffee",
  },

  // === TEA & NON-COFFEE ===
  {
    id: "matcha-oat-latte",
    name: "Artisan Matcha Latte",
    category: "Tea & Non-Coffee",
    price: 32000,
    description:
      "Bubuk matcha Uji pilihan yang lembut berpadu dengan susu segar creamy dan aroma teh hijau autentik.",
    isFavorite: true,
    badge: "Great Tea",
    hasTemperatureOption: true,
    hasSugarLevel: true,
    hasIceLevel: true,
    accentTone: "sage",
  },
  {
    id: "lychee-earl-grey",
    name: "Lychee Earl Grey Iced Tea",
    category: "Tea & Non-Coffee",
    price: 26000,
    description:
      "Seduhan teh Earl Grey aromatik dengan sirup leci dan buah leci utuh yang menyegarkan sore hari.",
    hasTemperatureOption: false,
    hasSugarLevel: true,
    hasIceLevel: true,
    accentTone: "sage",
  },
  {
    id: "chamomile-honey-tea",
    name: "Chamomile Honey Infusion",
    category: "Tea & Non-Coffee",
    price: 25000,
    description:
      "Teh bunga chamomile hangat yang menenangkan dengan sentuhan madu asli Sumbawa.",
    hasTemperatureOption: true,
    hasSugarLevel: true,
    hasIceLevel: false,
    accentTone: "sage",
  },
  {
    id: "dark-chocolate-chill",
    name: "Signature Dark Chocolate",
    category: "Tea & Non-Coffee",
    price: 29000,
    description:
      "Cokelat hitam pekat dan creamy tanpa rasa pahit berlebih. Nikmat disajikan hangat maupun dingin.",
    hasTemperatureOption: true,
    hasSugarLevel: true,
    hasIceLevel: true,
    accentTone: "coffee",
  },

  // === DESSERT ===
  {
    id: "burnt-cheesecake",
    name: "Basque Burnt Cheesecake",
    category: "Dessert",
    price: 35000,
    description:
      "Kue keju panggang bertekstur lembut lumer di dalam dengan karamelisasi tipis di bagian atas.",
    isFavorite: true,
    badge: "Favorit",
    accentTone: "amber",
  },
  {
    id: "tiramisu-cup",
    name: "Classic Espresso Tiramisu",
    category: "Dessert",
    price: 34000,
    description:
      "Lapisan ladyfinger celup espresso, krim mascarpone lembut, dan taburan bubuk kakao.",
    accentTone: "coffee",
  },
  {
    id: "croffle-maple",
    name: "Crispy Croffle & Vanilla Gelato",
    category: "Dessert",
    price: 30000,
    description:
      "Croffle renyah hangat dengan satu scoop es krim vanila dan sirup maple.",
    accentTone: "amber",
  },

  // === QUICK BITES ===
  {
    id: "truffle-fries",
    name: "Crispy Herb French Fries",
    category: "Quick Bites",
    price: 26000,
    description:
      "Kentang goreng renyah berbumbu rempah rosemary dan bawang putih, disajikan dengan saus mayo spesial.",
    accentTone: "cream",
  },
  {
    id: "mix-platter",
    name: "Sekitar Chill Platter",
    category: "Quick Bites",
    price: 45000,
    description:
      "Porsi berbagi berisi kentang goreng, chicken popcorn, sosis panggang, dan dua pilihan saus cocol.",
    isFavorite: true,
    badge: "Pas Buat Ramean",
    accentTone: "amber",
  },
  {
    id: "chicken-katsu-toast",
    name: "Crispy Chicken Toast",
    category: "Quick Bites",
    price: 34000,
    description:
      "Roti panggang mentega isi ayam krispi, selada segar, dan saus keju gurih.",
    accentTone: "cream",
  },
  {
    id: "pisang-goreng-keju",
    name: "Banana Fritters Brown Sugar",
    category: "Quick Bites",
    price: 25000,
    description:
      "Pisang goreng renyah hangat dengan taburan keju parut dan saus gula aren khas.",
    accentTone: "amber",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

