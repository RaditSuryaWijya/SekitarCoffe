# SEKITAR COFFEE AND CHILL — Web & QR Menu

Website profil bisnis dan QR Menu digital untuk **SEKITAR COFFEE AND CHILL** (Ujung KTC, Kec. Taliwang, Kabupaten Sumbawa Barat, NTB).

## Fitur Utama

- **Landing Page (`/`)**: Profil kafe, menu unggulan, fasilitas (WFC, parkir gratis luas, ramah keluarga), ulasan Google Maps, peta lokasi, dan tombol reservasi/delivery WhatsApp.
- **QR Menu (`/menu`)**: Menu mobile-first dengan deteksi nomor meja otomatis via URL (`?meja=04`), status buka/tutup otomatis sesuai zona waktu **WITA**, pencarian & filter kategori, pemilihan varian (Hot/Ice, level gula, level es), serta checkout langsung ke WhatsApp.
- **Generator QR Meja (`/qr`)**: Halaman khusus untuk membuat, mengunduh (PNG/SVG), dan mencetak kartu QR per meja secara satuan maupun batch.
- **Manajemen Menu Mudah**: Edit daftar menu, harga, atau badge favorit di [src/data/menu.ts](src/data/menu.ts) tanpa mengubah komponen UI.

## Menjalankan dengan Docker (Produksi)

Pastikan Docker dan Docker Compose sudah terpasang, lalu jalankan:

```bash
docker compose up -d --build
```

Aplikasi akan berjalan di `http://localhost:3001` (QR Menu: `http://localhost:3001/menu?meja=04`).

Untuk menghentikan container:

```bash
docker compose down
```

