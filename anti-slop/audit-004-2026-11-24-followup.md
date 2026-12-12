# Laporan Tindak Lanjut Audit Antislop Mode 2 (AFTER): Redesign "Garasi Aspal & Beton"

Tanggal: 2026-11-24
Rujukan Audit: `anti-slop/audit-004-2026-11-24.md`
Arah Visual yang Dipilih Pemilik: Opsi A (Garasi Aspal & Beton: Hybrid Dark-Anchor + Warm Garage Light), perombakan `DESIGN.md`, redesign landing page penuh, dan penyelarasan CTA hero serta informasi buka hari Minggu.

---

## Ringkasan Perbaikan 10 Temuan

1. **Temuan #1 (Preload logo kecil bersaing dengan hero LCP):** Dihapus prop `eager` pada `src/components/ui/WorkshopLogo.tsx` dan `src/components/sections/SiteHeader.tsx`, serta ditambahkan `sizes="65px"`. Terverifikasi di `.next/server/app/index.html` bahwa `logo-motuba-mark.png` tidak lagi dipreload di `<head>`, sementara `hero-garasi-motuba.jpg` menjadi satu-satunya gambar preload dengan `fetchPriority="high"`.
2. **Temuan #2 (Label CTA hero tidak cocok dengan aksi):** Di `src/components/sections/HeroSection.tsx`, tombol utama kini bertuliskan `Chat WhatsApp Langsung` yang langsung membuka `wa.me`, dan tombol kedua bertuliskan `Isi Form Cek Keluhan` yang mengarah ke `#keluhan`, ditambah tautan cepat `Buka Rute Google Maps` dan nomor telepon `0838-7881-8557`.
3. **Temuan #3 (Klaim "restorasi" tidak ada di layanan resmi):** Dihapus dari paragraf hero di `src/components/sections/HeroSection.tsx` dan diganti menjadi `"Perapian bodi mobil tua"` di `src/lib/seo.ts`.
4. **Temuan #4 (Terminologi `SLOT HERO` & `SLOT 01-04` bocor ke UI):** Dihapus seluruh bar header slot dari `src/components/ui/WorkshopPhotoFrame.tsx` dan `src/data/workshop.ts`. Foto garapan kini tampil bersih tanpa bingkai ala wireframe CMS.
5. **Temuan #5 (Penomoran `01/02/03` & `01-04` pada daftar non-sekuensial):** Diganti dengan 3 ikon SVG bengkel sederhana pada `src/components/sections/QuickInfoStrip.tsx` (jadwal Minggu ditaruh di posisi pertama sekaligus di Top Utility Bar `SiteHeader.tsx`), dan layanan di `src/components/sections/ServicesSection.tsx` memakai hierarki kartu asimetris 1+2+1 tanpa nomor urut buatan.
6. **Temuan #6 (Arah visual terasa seperti dokumen/SaaS):** `DESIGN.md`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/manifest.ts`, dan seluruh section dirombak ke sistem **Garasi Aspal & Beton** (`#161513` / `#211F1C` untuk Header, Hero photo-first, Panel Aksi Lokasi, Footer, dan Mobile Action Bar; `#F6F5F1` / `#EAE7DF` / `#FFFFFF` untuk isi layanan, galeri, form, ulasan, dan detail lokasi).
7. **Temuan #7 (Garis kiri dekoratif `border-l-2` pada daftar layanan):** Dihapus dan diganti menjadi daftar `list-disc` standar di `src/components/sections/ServicesSection.tsx`.
8. **Temuan #8 (Drift `DESIGN.md` vs kode & rasio galeri jomplang):** `DESIGN.md` ditulis ulang sepenuhnya agar sinkron dengan kode aktual, dan `src/components/sections/GallerySection.tsx` diubah menjadi 1 kartu utama gelap (`Honda Civic Wonder`) plus 3 kartu foto `4:3` sejajar (`objectPosition: "50% 42%"` pada foto kopling).
9. **Temuan #9 (Nada copy kaku & ejaan):** Label `"Nama Anda"` di `src/components/sections/ConsultationForm.tsx` diubah menjadi `"Nama panggilan"`, nada catatan di `src/components/sections/ReviewsSection.tsx` disesuaikan menjadi `"Garasi rumahan ini..."`, dan `routeLandmark` di `src/data/workshop.ts` diperbaiki menjadi `"masuk ke dalam."`.
10. **Temuan #10 (Placeholder SVG lama tertinggal):** `placeholderSrc` dan `placeholderHint` dihapus dari `src/data/workshop.ts` dan `src/components/ui/WorkshopPhotoFrame.tsx`, serta `public/images/placeholder-hero.svg` dan `public/images/placeholder-slot.svg` telah dihapus dari disk.

---

## Delivery Gate (`antislop`)

### Block 1: Hard Gate (Absolute)
- **R-02 PASS:** Pemeriksaan `grep -rn "—" src/ DESIGN.md` menghasilkan `CLEAN_NO_EM_DASH`. Tidak ada karakter em dash di UI maupun dokumen desain.
- **R-03 PASS:** Seluruh grid kolaps ke 1 kolom pada layar `< 640px`, `body` memakai `overflow-x: clip`, seluruh tombol/input/tautan memenuhi `min-h-11` / `min-h-12`, dan `SiteFooter` memberi `pb-[calc(5.75rem+env(safe-area-inset-bottom))]` agar tidak tertutup `MobileActionBar`.
- **R-17 PASS:** Tidak ada angka statistik fiktif; hanya menampilkan rating riil `4,5 / 5 (2 ulasan)`.
- **R-18 PASS:** Tidak ada testimoni fiktif; hanya 2 ulasan Google Maps asli (`Marlen Sutopo` dan `Martalia Kanaka`).
- **R-23 PASS:** Memakai 5 foto garasi asli dan logo resmi `logo-motuba-mark.png` (ditampilkan di dalam plakat terang `#F6F4EE` pada latar gelap tanpa `invert`).
- **R-24 PASS:** Ke-4 tautan navigasi (`#layanan`, `#garapan`, `#keluhan`, `#lokasi`) mengarah ke ID section yang ada di `src/app/page.tsx`.
- **R-25 PASS:** Seluruh 12 pasangan warna palet baru diverifikasi dengan `contrast-check.py` dan lulus WCAG AA/AAA (`4.82:1` hingga `16.59:1`).
- **R-26 PASS:** Seluruh tombol dan tautan memiliki aksi nyata (`wa.me`, `tel:`, Google Maps, `#keluhan`, `ServiceInquiryLink` preselect + scroll, `ConsultationForm` submit + validasi, `CopyButton`, `MobileNavDrawer`).
- **R-27 PASS:** `ConsultationForm` memiliki state error terstruktur (`role="alert"`), notice preselect (`aria-live="polite"`), dan hasil pratinjau + fallback popup terblokir; `CopyButton` memiliki state `idle`, `copied`, dan `error`.
- **R-28 PASS:** Tidak ada bagian FAQ template.
- **R-32 PASS:** `MobileNavDrawer` mendukung `Escape`, `Tab` focus trap, `inert` pada konten belakang, dan focus restore ke tombol `Menu`; `.dark-surface :focus-visible` menjamin focus ring kontras tinggi di area gelap.
- **R-33 PASS:** Seluruh perubahan ditulis langsung pada file sumber TSX/CSS, tanpa script patching.
- **R-34 PASS:** Tidak ada theme toggle; fixed hybrid system teruji konsisten di seluruh section.
- **R-35 PASS:** `pnpm format`, `pnpm lint` (`biome check`, 35 file, 0 error), dan `pnpm build` (Next.js 16.4.6 Turbopack, 8/8 halaman statis) lulus setelah edit terakhir. Verifikasi interaksi dicatat lewat inspeksi kode komponen dan output HTML `.next/server/app/index.html` (server dev interaktif tidak dijalankan di browser karena sandbox CLI).
  - Header & Top Bar: tautan telepon `tel:+6283878818557`, 4 tautan anchor `#layanan`/`#garapan`/`#keluhan`/`#lokasi`, tombol `Chat WhatsApp` -> `wa.me`, tombol `Menu` membuka `MobileNavDrawer`.
  - Hero: `Chat WhatsApp Langsung` -> `wa.me`, `Isi Form Cek Keluhan` -> `#keluhan`, `Buka Rute Google Maps` -> Maps URL, telepon -> `tel:`.
  - Services: 4 tombol `Tanya layanan ini` memicu event `motuba:select-service`, mengisi pilihan form, dan menggulir ke `#keluhan`.
  - Gallery: tautan `Konsultasi keluhan serupa` -> `#keluhan`.
  - ConsultationForm: submit kosong memfokuskan input wajib & menampilkan `role="alert"`; submit valid membentuk URL `wa.me`, membuka tab baru dengan fallback tombol manual + `CopyButton`.
  - Reviews, Location, Footer, & MobileActionBar: seluruh tautan eksternal, telepon, dan 2 tombol salin (`Salin Alamat`, `Salin Plus Code`) terhubung langsung ke aksi masing-masing.
- **R-36 PASS:** Klaim `"restorasi"` yang belum terkonfirmasi sudah dihapus; tidak ada klaim kepatuhan/performa buatan.
- **R-37 PASS:** `DESIGN.md` diperbarui penuh dengan Design Read dan Three Dials yang disetujui pemilik (Opsi A).
- **R-38 PASS:** Seluruh konten dan foto berasal dari data asli di `PRODUCT.md` dan `src/data/workshop.ts`.
- **R-39 PASS:** Aturan `cursor: pointer` dan `cursor: not-allowed` terpasang di `globals.css`; `<html lang="id">`, `<main>`, `<header>`, `<nav>`, `<footer>`, satu `<h1>`, dan `aria-label` lengkap.
- **R-40 PASS:** Gambar hero memakai `preload={true}` dan `fetchPriority="high"` tanpa `loading="lazy"`; logo tidak lagi dipreload di `<head>`; seluruh gambar memiliki `width`, `height`, dan `sizes`.

### Block 2: Purpose-Gate
- **R-01 PASS:** Gradien hanya dipakai pada scrim hero (`HeroSection.tsx`) agar teks `#F6F4EE` tetap kontras tinggi di atas foto garasi.
- **R-04 PASS:** Hanya 3 ikon SVG fungsional berukuran 20px di `QuickInfoStrip.tsx` (kalender, pin lokasi, truk) sebagai penanda visual cepat menggantikan nomor `01-03`.
- **R-06 PASS:** `Barlow Condensed` (karakter papan nama/pelat otomotif), `Plus Jakarta Sans` (keterbacaan Bahasa Indonesia di HP), dan `IBM Plex Mono` dibatasi ketat untuk nomor telepon, Plus Code, koordinat, dan pratinjau WA.
- **R-07 PASS:** Tidak ada background grid/dot/blueprint.
- **R-08 PASS:** Tidak ada panah dekoratif pada tombol.
- **R-09 PASS:** Tidak ada capsule badge dekoratif di atas H1 atau di kartu layanan.
- **R-10 PASS:** Tidak ada glassmorphism (`backdrop-blur`).
- **R-12 PASS:** Kartu duduk datar dengan batas `border-border`; bayangan hanya pada `MobileNavDrawer` dan `MobileActionBar`.
- **R-13 PASS:** Tidak ada efek glow.
- **R-14 PASS:** Kartu layanan memakai struktur asimetris 1+2+1 sesuai bobot konten (`core`, `body`, `pickup`).
- **R-19 PASS:** Memenuhi `MOTION 1` (transisi warna `150ms ease-out` pada hover/focus dengan `prefers-reduced-motion`).
- **R-22 PASS:** Tidak ada ilustrasi generik; hanya foto garasi asli.

### Block 3: Liveliness
- **Dials:** `ENERGY 2 / RHYTHM 3 / MOTION 1` dinyatakan di `DESIGN.md` dan diterapkan konsisten.
- **Focal Point, Whitespace, Accent, Identity Motif:** Terpenuhi lewat hero foto garasi penuh, pergantian band gelap-terang yang teratur, aksen tunggal `#B93122` / `#F06452`, dan foto bengkel asli tanpa bingkai CMS.

### Block 4: Craftsmanship & Quality Locks
- **C-1 s/d C-5, R-05, R-11, R-15, R-16, R-20, R-21, R-29, R-30, R-31 PASS:** Seluruh seksi dibangun dari kebutuhan bengkel rumahan Motuba di Srandakan, tanpa buzzword AI, tanpa cloning produk SaaS, dan setiap keputusan desain tercatat satu baris di `DESIGN.md` bagian 7.
