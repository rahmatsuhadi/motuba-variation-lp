# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Pemilik motuba di Bantul & Yogyakarta (pekerja Senin–Sabtu):** Baru punya waktu luang mengurus mobil tua di akhir pekan, khususnya hari Minggu saat banyak bengkel umum tutup. Butuh kepastian bengkel buka hari Minggu, kejelasan jenis pengerjaan (servis, cat, variasi), dan alur janjian sebelum meluncur ke Srandakan.
- **Pengendara & penghobi di jalur pesisir selatan:** Sedang touring, berwisata, atau melintas sekitar Jl. Kuwaru, Srandakan, Pantai Baru, atau koridor Jalur Jalan Lintas Selatan (JJLS) dan mendadak butuh pengecekan atau pertolongan ringan. Butuh akses WhatsApp dan rute Google Maps yang cepat dari layar HP di sinyal 4G pedesaan, dengan patokan dusun yang jelas.
- **Pemilik mobil tua di area Srandakan & sekitarnya:** Unit mengalami kendala sehingga repot atau berisiko disetir langsung ke bengkel, atau belum sempat mengantar sendiri. Butuh kejelasan syarat layanan jemput unit secara jujur sejak awal (jangkauan area sekitar, kondisi mobil, dan kesepakatan jadwal via WhatsApp).

## Product Purpose

Landing page **Motuba Variation Workshop** berfungsi sebagai pusat identitas digital dan pintu konsultasi awal sebelum pelanggan datang ke bengkel. Produk ini ada untuk:

1. Menyampaikan branding jujur sesuai realita bengkel mobil rumahan spesialis mobil tua (motuba) di pesisir selatan Bantul — rapi, terpercaya, dan dekat dengan penghobi, tanpa memoles tampilan menjadi bengkel modern mewah yang menciptakan ekspektasi keliru.
2. Mengarahkan calon pelanggan untuk mengirim ringkasan mobil dan keluhan langsung ke WhatsApp (`0838-7881-8557`) guna janjian jadwal fleksibel atau menanyakan ketersediaan jemput unit.

Keberhasilan diukur dari kemudahan calon pelanggan memahami layanan serta batasannya, menemukan lokasi secara akurat, dan mengirim pesan keluhan terstruktur ke WhatsApp tanpa hambatan.

## Positioning

Bengkel rumahan spesialis mobil tua di koridor pesisir selatan Bantul (Jopaten RT 5, Poncosari, Srandakan) dengan karakter kerja santai, guyub, komunikasi langsung dengan mekanik, jadwal fleksibel yang paling aktif di hari Minggu (saat banyak bengkel umum tutup), serta opsi jemput unit kondisional untuk area sekitar.

## Operating Context

- **Lokasi fisik:** Jopaten RT 5, Kepunten, Poncosari, Kec. Srandakan, Kabupaten Bantul, Daerah Istimewa Yogyakarta 55762 (`269Q+RV Poncosari`, koordinat `-7.9804125, 110.2397199`), dekat jalur Jl. Kuwaru / koridor Poncosari–Kretek / JJLS.
- **Alur operasional:** Tidak menggunakan slot booking otomatis; pelanggan mengirim ringkasan mobil, keluhan, rencana hari, dan cara kedatangan via WhatsApp (`https://wa.me/6283878818557`) untuk menyepakati jadwal dan estimasi awal bersama mekanik.
- **Kondisi akses pengguna:** Mayoritas diakses lewat ponsel, termasuk saat berada di perjalanan di area pedesaan/pesisir dengan kualitas sinyal seluler beragam.

## Capabilities and Constraints

- **Ruang lingkup tetap fokus:** Single-page landing page ringan untuk konversi konsultasi ke WhatsApp (tanpa ekspansi halaman/fitur berat untuk jangka menengah).
- **Layanan terkonfirmasi:**
  1. Servis & Perawatan (mesin, karburator/bahan bakar lawas, pengereman, kaki-kaki, kelistrikan ringan).
  2. Pengecatan & Perapian (panel, bodi keropos/kusam, penyegaran tampilan).
  3. Variasi & Penyesuaian (aksesori eksterior/interior ringan, penyesuaian dudukan).
  4. Jemput Unit Area Sekitar (kondisional sesuai jangkauan area Srandakan/Bantul sekitar, kondisi mobil, jadwal mekanik, dan kesepakatan biaya via WhatsApp).
- **Fungsionalitas inti:** Form cek keluhan tanpa database yang membentuk tautan `wa.me` berisi pesan terstruktur beserta pratinjau & tombol salin cadangan; tombol salin alamat & Plus Code; tautan rute Google Maps (`https://maps.app.goo.gl/x7qM7bokkogZkpKh8`) dan panggilan telepon (`tel:+6283878818557`); pusat data terpadu di `src/data/workshop.ts`; SEO lokal (OpenGraph & JSON-LD `AutoRepair`).
- **Non-goals (dilarang ditambahkan tanpa persetujuan baru):** Login pengguna, dashboard admin, CMS berbasis database, sistem booking kalender berbasis slot jam real-time, katalog harga tetap atau stok suku cadang, pembayaran online/checkout, dan widget chat kustom di luar WhatsApp.

## Brand Commitments

- **Nama resmi di website:** **Motuba Variation Workshop** (`Motuba Variation / Workshop, Srandakan`).
- **Pemisahan identitas brand:** Website 100% difokuskan sebagai bengkel mobil dan **tidak mencampurkan** label lama Google Maps *"grosir endok gemak"* agar calon pelanggan baru langsung yakin ini bengkel mobil serius.
- **Suara & nada komunikasi:** Jujur, apa adanya, santai/guyub khas garasi rumahan Yogyakarta, informatif tanpa buzzword pemasaran generik atau klaim berlebihan.
- **Aset identitas:** Logo mark tersedia di `public/images/logo-motuba-mark.png` dan dipanggil lewat komponen `WorkshopLogo`.

## Evidence on Hand

- **Foto asli bengkel & garapan (di `public/images/` dan direferensikan di `src/data/workshop.ts`):**
  - Hero: `public/images/hero-garasi-motuba.jpg` (serta gambar OpenGraph `public/images/og-motuba-workshop.jpg`).
  - Galeri garapan: `public/images/garapan-civic-wonder.jpg` (Honda Civic Wonder), `public/images/garapan-ganti-kopling.jpg` (Penggantian Matahari Kopling), `public/images/garapan-mesin-karburator.jpg` (Servis Mesin Karburator), `public/images/garapan-kelistrikan-kabel.jpg` (Penelusuran Kelistrikan & Kunci Kontak).
- **Ulasan Google Maps terverifikasi di repo (`src/data/workshop.ts`):** Rating `4,5` dari `2` ulasan asli — Marlen Sutopo (5 bintang: *"Free kopi sepusnya"*) dan Martalia Kanaka (4 bintang: *"handal mekaniknya.."*).
- **Pembaruan operasional & hal yang tidak boleh dikarang:**
  - Profil Google Business Profile sudah diklaim pemilik; jika ada ulasan baru di Google Maps yang belum disalin ke `src/data/workshop.ts`, statusnya masih menunggu sinkronisasi data dan **tidak boleh dikarang**.
  - Belum ada akun media sosial resmi yang ditautkan pada website.
  - Tidak ada angka statistik jumlah mobil selesai, persentase kepuasan, testimoni fiktif, maupun foto stok eksternal yang disamarkan sebagai garapan bengkel.

## Product Principles

1. **Kejujuran di atas polesan:** Setiap foto, ulasan, jadwal, dan syarat layanan harus mencerminkan kondisi garasi rumahan yang sebenarnya; jangan pernah mengarang statistik, testimoni, atau citra bengkel modern mewah.
2. **WhatsApp adalah pintu utama:** Semua alur konsultasi, pengecekan keluhan, jadwal fleksibel, dan konfirmasi jemput unit bermuara pada pesan WhatsApp yang jelas dan langsung ke mekanik.
3. **Ringan & siap pakai di lapangan:** Harus cepat dimuat dan mudah dioperasikan satu tangan dari layar HP di sinyal 4G pedesaan (terutama untuk akses WA, rute Maps, dan salin alamat).
4. **Sederhana untuk dirawat pemilik:** Tanpa backend/CMS rumit; pembaruan konten dan foto garapan cukup lewat satu sumber data (`src/data/workshop.ts`) dan folder `public/images/`.

## Accessibility & Inclusion

- Memenuhi kontras WCAG AA (minimal 4.5:1 untuk teks normal dan 3:1 untuk teks besar/komponen UI).
- Seluruh kontrol interaktif dapat dioperasikan penuh via keyboard (`Tab`, `Enter`, `Space`, `Escape`) dengan indikator fokus terlihat jelas.
- Target sentuh minimal 44x44px pada perangkat mobile, tanpa horizontal overflow, dan status validasi form terbaca screen reader (`aria-live="polite"`).
