# Architecture Specification: Motuba Variation Workshop

Dokumen ini menjabarkan arsitektur teknis landing page **Motuba Variation Workshop** yang selaras dengan kondisi aktual workspace `/home/mattz/project/motuba`.

---

## 1. Stack Teknologi Terverifikasi

Spesifikasi berikut diambil langsung dari `package.json`, `tsconfig.json`, `next.config.ts`, dan `biome.json` yang terpasang di proyek:

| Lapisan | Teknologi & Versi | Catatan Konfigurasi Aktual |
| --- | --- | --- |
| Framework | Next.js `16.4.6` | App Router di `src/app/`, bundler Turbopack |
| UI Runtime | React `19.3.0`, React DOM `19.3.0` | Server Components default, Client Components selektif |
| Bahasa | TypeScript `^5` | `strict: true`, path alias `@/*` mengarah ke `./src/*` |
| Styling | Tailwind CSS `4.3.3` + `@tailwindcss/turbopack` | Loader `*.css` terpasang di `next.config.ts`; konfigurasi CSS-first via `@import "tailwindcss"` dan `@theme inline` di `src/app/globals.css` |
| Linter & Formatter | Biome `2.4.2` | Script `pnpm lint` menjalankan `biome check`, `pnpm format` menjalankan `biome format --write` dengan domain `next` dan `react` mode `recommended` |
| Package Manager | `pnpm@10.33.2` | Manajemen dependensi & script proyek |

---

## 2. Prinsip Arsitektur

1. **Static-First, Zero-Backend, Zero-Database:**
   Seluruh halaman dirender secara statis (Static Site Generation) saat build. Tidak ada API route privat, database, atau sesi login yang harus dirawat bengkel. Hal ini menekan risiko downtime, menghilangkan biaya maintenance server database, dan menjaga kecepatan muat saat dibuka melalui jaringan 4G di area Srandakan atau jalur pesisir selatan.
2. **Content-as-Code Terpusat:**
   Semua data bisnis, daftar layanan, teks operasional fleksibel, slot galeri garapan, serta kutipan ulasan Google Maps dikumpulkan dalam satu modul TypeScript bertipe ketat (`src/data/workshop.ts`). Pemilik dapat memperbarui isi layanan atau memasukkan foto satu per satu tanpa menyentuh file komponen UI.
3. **Minimal Client JavaScript:**
   Sebagian besar antarmuka dirender sebagai Server Components. Directive `"use client"` hanya diberikan pada bagian yang benar-benar membutuhkan state browser atau event pengguna (drawer navigasi mobile, form konsultasi WhatsApp, dan tombol salin alamat/pesan).
4. **Resilience & Functional Completeness:**
   Setiap tombol dan form punya perilaku nyata serta fallback yang aman (termasuk fallback salin pesan bila tautan `wa.me` diblokir browser atau Clipboard API tidak tersedia).

---

## 3. Struktur Direktori Rencana

```text
/home/mattz/project/motuba/
├── PRD.md                                  # Kebutuhan produk & scope branding
├── ARCHITECTURE.md                         # Spesifikasi teknis proyek (dokumen ini)
├── DESIGN.md                               # Arah desain, palet, tipografi, & aturan antislop
├── public/
│   └── images/                             # Folder aset foto bengkel (saat ini kosong)
│       ├── placeholder-hero.svg            # Aset visual placeholder jujur untuk slot hero
│       └── placeholder-slot.svg            # Aset visual placeholder jujur untuk slot galeri
└── src/
    ├── app/
    │   ├── layout.tsx                      # RootLayout (LayoutProps<"/">, lang="id", font, metadata, JSON-LD)
    │   ├── globals.css                     # Token tema Tailwind v4 (@theme inline) & base a11y rules
    │   └── page.tsx                        # Komposisi seksi landing page (Server Component)
    ├── data/
    │   └── workshop.ts                     # Sumber data tunggal bisnis, layanan, slot galeri, & ulasan
    ├── lib/
    │   └── whatsapp.ts                     # Helper murni penyusun pesan & URL wa.me terstruktur
    └── components/
        ├── ui/
        │   ├── WorkshopLogo.tsx            # Komponen logo wordmark dummy terisolasi (siap ganti SVG/PNG)
        │   ├── WorkshopPhotoFrame.tsx      # Penampil foto asli vs placeholder jujur dengan rasio terkunci
        │   └── CopyButton.tsx              # Client Component tombol salin teks dengan status accessible
        └── sections/
            ├── SiteHeader.tsx              # Header navigasi desktop & pemicu drawer mobile
            ├── MobileNavDrawer.tsx         # Client Component drawer navigasi mobile (Escape + focus restore)
            ├── HeroSection.tsx             # Hero pesisir selatan, CTA primer/sekunder, & slot hero
            ├── QuickInfoStrip.tsx          # Strip 3 fakta operasional (lokasi, jadwal Minggu, jemput unit)
            ├── ServicesSection.tsx         # Daftar layanan 01-04 bergaya lembar kerja servis
            ├── GallerySection.tsx          # Galeri 4 slot garapan nyata (asimetris 1 lebar + 3 pendukung)
            ├── ConsultationSection.tsx     # Wrapper seksi jadwal fleksibel + penempatan form WA
            ├── ConsultationForm.tsx        # Client Component form cek keluhan cepat ke WhatsApp
            ├── ReviewsSection.tsx          # Seksi 2 ulasan asli Google Maps & tombol tulis ulasan
            ├── LocationSection.tsx         # Seksi alamat, patokan Jl. Kuwaru, Plus Code, & salin rute
            ├── SiteFooter.tsx              # Footer ringkas sesuai struktur konten + ruang aman mobile bar
            └── MobileActionBar.tsx         # Bar aksi tetap khusus layar mobile (Chat WA & Rute Maps)
```

---

## 4. Batas Server Components vs Client Components

Pemisahan komponen dilakukan secara ketat agar bundle JavaScript klien tetap ramping:

| Komponen | Jenis | Alasan & Perilaku Teknis |
| --- | --- | --- |
| `src/app/page.tsx` | Server Component | Menyusun seluruh seksi halaman dan menyalurkan data statis dari `workshop.ts`. |
| `HeroSection`, `QuickInfoStrip`, `ServicesSection`, `GallerySection`, `ReviewsSection`, `LocationSection`, `SiteFooter`, `MobileActionBar`, `WorkshopLogo`, `WorkshopPhotoFrame` | Server Component | Merender HTML statis murni tanpa state klien sehingga langsung terhidrasi ringan dan ramah SEO. |
| `MobileNavDrawer` | Client Component | Mengelola state buka/tutup menu pada layar sempit, menutup drawer saat tombol `Escape` ditekan atau klik tautan, mengunci/mengembalikan fokus ke tombol pemicu `Menu`, serta menandai `aria-expanded`. |
| `ConsultationForm` | Client Component | Mengelola state form keluhan (mobil/tahun, kebutuhan, cara kedatangan, rencana hari, catatan), memvalidasi input kosong sebelum redirect, menyusun URL `wa.me`, menampilkan status `aria-live="polite"`, dan menyediakan pratinjau pesan + fallback salin teks. |
| `CopyButton` | Client Component | Memanggil `navigator.clipboard.writeText` untuk menyalin alamat, Plus Code, atau teks pesan WA, menampilkan konfirmasi `Tersalin` sementara, dan menampilkan pesan error jujur jika API clipboard gagal/diblokir. |

---

## 5. Model Data & Mekanisme Update Foto 1 per 1

Seluruh tipe data ditempatkan di `src/data/workshop.ts` agar aman secara TypeScript (`strict: true`):

```ts
export interface WorkshopProfile {
  brandName: string;
  taglineLocation: string;
  phoneDisplay: string;
  whatsappE164: string; // "6283878818557"
  mapsUrl: string;
  address: string;
  plusCode: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  routeLandmark: string;
  scheduleSummary: string;
  pickupPolicy: string;
}

export interface ServiceItem {
  code: string; // "01", "02", "03", "04"
  slug: "servis" | "cat" | "variasi" | "jemput";
  title: string;
  summary: string;
  symptomsOrNotes: string[];
  conditionNote?: string;
}

export interface GallerySlot {
  slotCode: string; // "SLOT 01" .. "SLOT 04"
  imageSrc: string | null; // contoh: "/images/garapan-01.jpg" atau null jika belum diisi
  alt: string;
  carModel: string; // saat kosong: label placeholder jujur seperti "[Belum diisi foto garapan]"
  workSummary: string;
  placeholderHint: string;
  width: number;
  height: number;
  featured?: boolean;
}

export interface GoogleReview {
  author: string;
  rating: number;
  dateLabel: string;
  comment: string;
  sourceLabel: string;
}
```

### Alur Kerja Pemilik Saat Menambahkan Foto 1 per 1
1. Simpan file foto asli (disarankan format `.webp` atau `.jpg` terkompresi) ke dalam `/home/mattz/project/motuba/public/images/`, misalnya `hero-bengkel.jpg` atau `garapan-01.jpg`.
2. Buka `src/data/workshop.ts`, ubah `imageSrc: null` pada slot terkait menjadi `"/images/garapan-01.jpg"`, lalu perbarui `carModel`, `workSummary`, `alt`, serta dimensi `width` dan `height` jika perlu. Komponen `WorkshopPhotoFrame` otomatis beralih dari mode placeholder jujur ke foto asli tanpa mengubah layout seksi lain.

### Alur Kerja Mengganti Logo Dummy
1. Simpan file logo baru (`logo-motuba.svg` atau `logo-motuba.png`) di `public/images/`.
2. Ganti implementasi wordmark sementara di `src/components/ui/WorkshopLogo.tsx` dengan `<Image>` atau `<svg>` logo baru dalam satu file saja, otomatis memperbarui tampilan di Header dan Footer.

---

## 6. Konvensi Khusus Next.js 16.4.6, Tailwind v4, & Performa

1. **Root Layout (`src/app/layout.tsx`):**
   - Menggunakan tipe bawaan Next.js 16 `LayoutProps<"/">` pada fungsi `RootLayout`.
   - Menetapkan `<html lang="id">` agar pembaca layar dan mesin pencari mengenali bahasa utama situs secara tepat.
   - Menggunakan `next/font/google` untuk mengunduh dan melakukan self-hosting font saat build (tanpa request jaringan ke Google saat halaman dibuka browser):
     - `Barlow_Condensed`: wajib menyertakan `weight: ["600", "700"]` (karena non-variable font di Google Fonts), `subsets: ["latin"]`, `display: "swap"`, dan CSS variable `--font-display`.
     - `Plus_Jakarta_Sans`: variable font, `subsets: ["latin"]`, `display: "swap"`, dan CSS variable `--font-sans`.
     - `IBM_Plex_Mono`: wajib menyertakan `weight: ["400", "500"]`, `subsets: ["latin"]`, `display: "swap"`, dan CSS variable `--font-mono`.
2. **Penanganan Gambar & LCP (R-40):**
   - Mengikuti API `next/image` di Next.js 16.4.6 (prop `priority` sudah usang dan diganti dengan `preload={true}`).
   - Gambar hero di atas lipatan memakai `<Image preload={true} ... />` atau tag `<img>` statis dengan `width`, `height`, `fetchPriority="high"`, dan **tidak pernah** menggunakan `loading="lazy"`.
   - Semua gambar di bawah lipatan (`GallerySection`) wajib menyertakan `width`, `height`, atau rasio `aspect-ratio` terkunci agar Cumulative Layout Shift (CLS) tetap nol, serta memakai `loading="lazy"`.
   - Tidak ada script pihak ketiga yang memblokir render di `<head>`.
3. **Konfigurasi CSS Tailwind v4 (`src/app/globals.css`):**
   - Blok `@media (prefers-color-scheme: dark)` bawaan starter Next.js **dihapus**, karena website ini sengaja memakai tema tetap terang hangat (*Retro Workshop Manual*) agar konsisten dengan foto siang hari dan keterbacaan di luar ruangan.
   - Seluruh token warna dan font didefinisikan menggunakan `@theme inline` sehingga kelas utilitas Tailwind (`bg-canvas`, `text-ink`, `bg-accent`, `font-display`, dll.) tersinkronisasi langsung dengan variabel CSS.
   - Tailwind v4 preflight menyetel `cursor: default` pada elemen `<button>`. Oleh karena itu, `@layer base` di `globals.css` wajib menyertakan aturan global `cursor: pointer` untuk seluruh kontrol interaktif aktif (`a[href], button:not(:disabled), summary, select, label[for], input[type="radio"], input[type="checkbox"]`) dan `cursor: not-allowed` untuk elemen disabled.
   - Aturan `:focus-visible` dan `@media (prefers-reduced-motion: reduce)` didefinisikan secara eksplisit di lapisan base agar tidak pernah hilang di komponen mana pun.

---

## 7. SEO Lokal & Keamanan Ringan

### SEO Lokal (`Metadata` & JSON-LD)
- `export const metadata: Metadata` pada `src/app/layout.tsx` mengisi judul unik, deskripsi lokal Bantul & Srandakan, kata kunci relevan motuba, OpenGraph, serta `robots` yang mengizinkan pengindeksan.
- Menyematkan satu skrip `<script type="application/ld+json">` pada `layout.tsx` atau `page.tsx` dengan skema `AutoRepair` (`schema.org`) berisi data terverifikasi saja: nama bengkel, alamat Poncosari Srandakan, koordinat geo `-7.9804125 / 110.2397199`, telepon `+6283878818557`, dan `aggregateRating` riil (`4.5` dari `2` ulasan). Tidak menambahkan jam buka terstruktur palsu karena jadwal bengkel bersifat fleksibel by appointment.

### Keamanan & Sanitasi Ringan
- Helper `buildWhatsAppUrl` di `src/lib/whatsapp.ts` melakukan `.trim()` pada seluruh input teks dan menyandikan payload pesan menggunakan `encodeURIComponent` sebelum ditempel ke `https://wa.me/6283878818557?text=...`.
- Seluruh tautan eksternal (`Google Maps`, `wa.me`) wajib menyertakan `rel="noopener noreferrer"` bila dibuka pada tab baru.
- Tidak ada penyimpanan data pribadi pengguna ke server atau pelacakan pihak ketiga pada fase MVP.

---

## 8. Alur Verifikasi & Deployment

### Verifikasi Lokal Sebelum Rilis
1. Jalankan pemeriksaan kualitas kode & format dengan `pnpm lint` (`biome check`).
2. Jalankan build produksi `pnpm build` untuk memastikan tidak ada error TypeScript, error `next/font`, atau warning komponen React/Next.js.
3. Jalankan server hasil build (`pnpm start`) lalu uji di browser nyata pada 3 rentang ukuran layar:
   - Phone: `375px`
   - Tablet / Small Laptop: `768px`
   - Desktop: `1280px+`
4. Uji fungsional & aksesibilitas:
   - Navigasi keyboard penuh (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape` pada drawer mobile).
   - Zoom halaman `200%` pada layar sempit untuk memastikan teks tidak terpotong dan tidak memunculkan scroll horizontal.
   - Uji form keluhan (submit kosong -> validasi error muncul; submit valid -> URL `wa.me` terbentuk dan tombol fallback salin pesan bekerja).
   - Uji tombol `Salin Alamat` / `Salin Plus Code` serta seluruh tautan anchor `#layanan`, `#garapan`, `#keluhan`, `#lokasi`.

### Opsi Deployment
Karena arsitektur sepenuhnya statis tanpa database, aplikasi siap dijalankan di platform hosting gratis maupun murah:
- **Vercel / Cloudflare:** cukup hubungkan repositori Git dengan build command `pnpm build` tanpa perlu environment variable rahasia.
- **VPS / Docker Node:** jalankan `pnpm build && pnpm start` di balik reverse proxy (Nginx/Caddy) dengan domain kustom bengkel.
