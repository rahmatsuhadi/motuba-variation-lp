# Design System & Direction: Motuba Variation Workshop

Dokumen ini menjadi sumber arah visual dan aturan desain untuk landing page **Motuba Variation Workshop**. Seluruh keputusan warna, tipografi, ritme tata letak, dan batasan komponen disusun agar halaman terasa langsung sebagai website bengkel otomotif yang tegas di layar pertama, namun tetap jujur, membumi, dan mudah dibaca di terik matahari siang hari sesuai karakter bengkel rumahan di Srandakan, Bantul.

---

## 1. Identitas & Kepribadian Visual

- **Nama Brand:** Motuba Variation Workshop
- **Tema Utama:** Garasi Aspal & Beton (Hybrid Dark-Anchor + Warm Garage Light)
- **Kepribadian yang Dituju:** tegas secara otomotif di titik buka-tutup (header, hero foto garasi penuh, panel aksi lokasi, dan footer), namun tetap hangat, jujur, dan terang bersih di bagian isi (layanan, galeri garapan, form keluhan, ulasan). Halaman harus memancarkan karakter bengkel rumahan spesialis mobil tua (motuba) di jalur Jl. Kuwaru dan JJLS Bantul tanpa kesan dokumen SaaS, wireframe CMS, maupun bengkel dealer modern mewah.
- **Hal yang Sengaja Dihindari:**
  - Tema krem broadsheet penuh dengan garis kotak `1px` dan penomoran monospace `01 / 02 / 03` pada daftar non-sekuensial yang membuat landing page terbaca seperti dokumen teknis atau template SaaS.
  - Label internal developer/CMS (`SLOT HERO`, `SLOT 01` sampai `SLOT 04`, `Dokumentasi Garasi`) pada bingkai foto pelanggan.
  - Full dark mode dari atas sampai bawah yang berisiko menyilaukan layar ponsel di bawah sinar matahari siang jalanan Bantul.
  - Statistik karangan, testimoni fiktif, klaim layanan yang belum terkonfirmasi (seperti "restorasi"), atau jargon bengkel modern (*Advanced Technology*, *ASE-Certified*).

---

## 2. Design Read & Three Dials

```text
Design Read: Local automotive workshop branding landing page for classic-car (motuba) owners in Bantul and Yogyakarta, in a "Garasi Aspal & Beton" hybrid dark-anchor + warm garage light style, dial ENERGY 2 / RHYTHM 3 / MOTION 1.
Dial: ENERGY 2 / RHYTHM 3 / MOTION 1
```

### Penjabaran Dial

| Dial | Level | Implementasi Nyata di Halaman |
| --- | --- | --- |
| **ENERGY** | `2` (Balanced) | Header & hero gelap aspal `#161513` membingkai foto garasi asli dengan judul display `Barlow Condensed` yang tegas dan aksen merah emblem `#B93122`, lalu bertransisi ke area isi terang `#F6F5F1` / `#EAE7DF` agar tetap ringan dan membumi. |
| **RHYTHM** | `3` (Asymmetric, Mixed Compositions) | Setiap seksi memakai komposisi berbeda sesuai kebutuhan konten: Top Utility Strip + Sticky Header gelap, Hero photo-first dengan scrim kiri, Strip Info 3 kolom berikon, Layanan asimetris (1 kartu penuh layanan inti + 2 kolom bodi/variasi + 1 panel jemput unit), Galeri 1 kartu utama gelap + 3 kartu foto `4:3` sejajar, Form split 2 kolom, Ulasan 2 kartu kutipan, Lokasi split dengan panel aksi gelap, dan Footer gelap. |
| **MOTION** | `1` (Hover & Focus States Only) | Tanpa animasi loop, bounce, atau parallax berat. Interaksi difokuskan pada respons hover/active `150ms ease-out`, focus ring kontras tinggi, serta transisi buka-tutup `MobileNavDrawer` yang cepat di jaringan 4G pedesaan. |

### Lima Liveliness Levers

1. **One focal point per screen:** di layar pertama, mata langsung tertuju pada judul `Bengkel Mobil Tua di Srandakan, Bantul`, tombol `Chat WhatsApp Langsung`, dan foto garasi asli yang tampil penuh di sisi kanan.
2. **Hierarchical contrast:** kontras tegas antara blok aspal gelap (`#161513`) untuk jangkar otomotif/aksi dengan blok beton hangat terang (`#F6F5F1` / `#EAE7DF`) dan kartu putih (`#FFFFFF`) untuk keterbacaan konten.
3. **Whitespace as structure:** jarak seksi lega dan pergantian nada latar (`#161513` -> `#EAE7DF` -> `#F6F5F1` -> `#EAE7DF` -> `#F6F5F1` -> `#EAE7DF` -> `#F6F5F1` -> `#161513`) memisahkan topik secara alami tanpa garis kotak berat.
4. **One deliberate accent:** merah emblem klasik `#B93122` (dan `#F06452` untuk teks/tautan di latar gelap) dipakai khusus pada tombol CTA utama, ikon info operasional, label bintang ulasan, dan status error form.
5. **Identity motif:** foto bengkel nyata tanpa bingkai teknis + jangkar aspal gelap di titik pembuka dan penutup.

---

## 3. Palet Warna & Verifikasi Kontras WCAG AA

Halaman memakai skema **Hybrid Dark-Anchor + Warm Garage Light** dengan 2 warna netral inti (Aspal `#161513` & Beton Hangat `#F6F5F1`) ditambah 1 aksen merah emblem (`#B93122`). Seluruh pasangan teks dan latar di bawah sudah diverifikasi dengan `.agents/skills/antislop-human/contrast-check.py`:

| Token CSS | Nilai Hex | Peran Visual | Hasil Uji Kontras (WCAG 2.x) |
| --- | --- | --- | --- |
| `--color-asphalt` | `#161513` | Latar gelap utama (Header, Hero, Panel Aksi Lokasi, Footer, Mobile Bar) | Basis latar gelap utama |
| `--color-asphalt-elevated` | `#211F1C` | Latar Top Utility Bar, tombol sekunder gelap | Basis latar gelap sekunder |
| `--color-asphalt-border` | `#36332E` | Garis pemisah halus pada permukaan gelap | Khusus garis pemisah non-teks |
| `--color-on-dark` | `#F6F4EE` | Teks utama, judul, dan fokus ring di permukaan gelap | `16.59:1` di atas `#161513` (PASS AA/AAA) |
| `--color-on-dark-muted` | `#C8C2B6` | Teks pendukung di permukaan gelap | `10.30:1` di atas `#161513` (PASS AA/AAA), `9.27:1` di atas `#211F1C` (PASS AA/AAA) |
| `--color-canvas` | `#F6F5F1` | Latar terang utama (Layanan, Konsultasi, Lokasi) | Basis latar terang utama |
| `--color-surface` | `#EAE7DF` | Latar band sekunder (QuickInfo, Galeri, Ulasan, kotak catatan) | Basis latar terang sekunder |
| `--color-card` / `--color-field` | `#FFFFFF` | Latar kartu konten dan input form | Basis permukaan kartu & input |
| `--color-border` | `#D8D3C8` | Garis tepi halus kartu konten | Khusus pembatas non-teks |
| `--color-ink` | `#181715` | Teks utama, judul, dan fokus ring di permukaan terang | Kontras maksimal di atas `#F6F5F1` dan `#FFFFFF` |
| `--color-ink-muted` | `#524E47` | Teks pendukung, label metadata, batas input form | `7.58:1` di atas `#F6F5F1` (PASS AA/AAA), `6.69:1` di atas `#EAE7DF` (PASS AA) |
| `--color-accent` | `#B93122` | Aksen tunggal merah emblem otomotif klasik | `5.96:1` dengan `#FFFFFF` (PASS AA), `5.46:1` di atas `#F6F5F1` (PASS AA), `4.82:1` di atas `#EAE7DF` (PASS AA) |
| `--color-accent-hover` | `#992619` | State hover dan active tombol utama | `7.94:1` dengan `#FFFFFF` (PASS AA/AAA) |
| `--color-accent-bright` | `#F06452` | Tautan/sorotan aksen khusus di atas permukaan gelap | `5.78:1` di atas `#161513` (PASS AA), `5.21:1` di atas `#211F1C` (PASS AA) |
| `--color-on-accent` | `#FFFFFF` | Teks di atas tombol aksen `#B93122` | Lihat verifikasi `--color-accent` |

---

## 4. Tipografi

| Peran Tipografi | Font Family | Bobot | Alasan Pemilihan (R-06) |
| --- | --- | --- | --- |
| **Display / Headings** | `Barlow Condensed` | `600`, `700` | Proporsi tegas menyerupai papan bengkel dan pelat nomor kendaraan klasik; memberi otoritas otomotif yang kuat di atas latar gelap maupun terang. |
| **Body / UI Copy** | `Plus Jakarta Sans` | `400`, `500`, `600`, `700` | Keterbacaan tinggi pada ukuran kecil di ponsel untuk kalimat Bahasa Indonesia. |
| **Machine / Numeric Data** | `IBM Plex Mono` | `400`, `500` | Dibatasi ketat hanya untuk data angka/kode mesin nyata: nomor telepon (`0838-7881-8557`), Plus Code (`269Q+RV Poncosari`), koordinat peta, dan pratinjau pesan WhatsApp. Dilarang dipakai untuk judul, eyebrow, atau nomor daftar layanan. |

### Aturan Skala & Teks
- `H1`: `clamp(2.5rem, 5.2vw + 0.9rem, 4.35rem)`, `line-height: 0.98`, `tracking: -0.02em`, natural capitalization.
- `H2`: `clamp(2rem, 3.2vw + 0.85rem, 3rem)`, `line-height: 1.05`.
- `Body`: maksimal `65ch`, `line-height: 1.65`.
- Semua daftar, catatan, dan tombol memakai **sentence case**, tanpa tanda em dash, tanpa eyebrow badge di atas heading, dan tanpa emoji dekoratif.

---

## 5. Komposisi & Ritme Seksi

| Urutan | Seksi | Permukaan | Pola Tata Letak (Desktop) |
| --- | --- | --- | --- |
| 1 | `SiteHeader` | Dark Asphalt (`#211F1C` + `#161513`) | Top Utility Bar (info buka Minggu, Srandakan/JJLS, nomor telepon klik langsung) + Sticky Header 1 baris (logo berplakat terang `#F6F4EE`, navigasi 4 tautan, tombol `Chat WhatsApp`, trigger `Menu`). |
| 2 | `HeroSection` | Dark Asphalt (`#161513`) | Photo-first split/bleed: foto garasi asli mengisi sisi kanan (`58%`) dengan gradient scrim kiri lembut agar teks `H1`, deskripsi layanan terkonfirmasi, tombol `Chat WhatsApp Langsung` (`wa.me`), tombol `Isi Form Cek Keluhan` (`#keluhan`), serta tautan cepat Maps & Telepon tetap kontras. |
| 3 | `QuickInfoStrip` | Warm Concrete (`#EAE7DF`) | 3 kolom sejajar (Jadwal buka Minggu, Lokasi Srandakan/JJLS, Jemput unit area sekitar) memakai 3 ikon SVG bengkel sederhana, tanpa kode nomor `01-03`. |
| 4 | `ServicesSection` | Light Canvas (`#F6F5F1`) | Hierarki asimetris 1+2+1: `Servis & Perawatan` full-width split, `Pengecatan & Perapian` + `Variasi & Penyesuaian` 2 kolom, dan `Jemput Unit Area Sekitar` full-width panel `#EAE7DF` dengan list standar tanpa garis tepi kiri dekoratif. |
| 5 | `GallerySection` | Warm Concrete (`#EAE7DF`) | 1 kartu utama gelap (`Honda Civic Wonder`) split 7:5 + 3 kartu foto pendukung `4:3` sejajar (`Penggantian Matahari Kopling`, `Servis Mesin Karburator`, `Penelusuran Kelistrikan & Kunci Kontak`) tanpa header `SLOT`. |
| 6 | `ConsultationSection` | Light Canvas (`#F6F5F1`) | Split 5:7 antara penjelasan jadwal/ketentuan jemput unit dan `ConsultationForm` berlatar putih `#FFFFFF` dengan label ramah (`Nama panggilan`) dan pratinjau WA. |
| 7 | `ReviewsSection` | Warm Concrete (`#EAE7DF`) | Header ringkas + skor `4,5 / 5` (`2 ulasan asli`) dan 2 kartu kutipan putih bersih. |
| 8 | `LocationSection` | Light Canvas (`#F6F5F1`) + Dark Card (`#161513`) | Kiri 7 kolom berisi kartu alamat, patokan jalur, Plus Code, koordinat, dan tombol salin; kanan 5 kolom berupa panel aksi gelap `Chat WhatsApp Dulu Sebelum Berangkat`. |
| 9 | `SiteFooter` | Dark Asphalt (`#161513`) | Identitas logo & ringkasan bengkel di kiri, 2 kolom tautan nyata di kanan, plus `padding-bottom` aman untuk `MobileActionBar`. |
| 10 | `MobileActionBar` | Dark Asphalt (`#161513`) | Fixed bottom bar khusus `< 768px` dengan tombol `Chat WA` dan `Rute Maps`. |

---

## 6. Responsivitas, Aksesibilitas, & Anti-Slop Locks

- **3 State Responsif:** Phone (`< 640px`, 1 kolom, `MobileActionBar` aktif, drawer navigasi), Tablet (`640px - 1023px`, 2 kolom layanan bodi, grid adaptif), Desktop (`>= 1024px`, kontainer maksimal `1160px`, hero full-bleed kanan).
- **Aksesibilitas Interaksi:** Seluruh elemen interaktif minimal `44 x 44 px`, `cursor: pointer`, `caret-color: var(--color-accent)`, dan aturan `.dark-surface :focus-visible` agar focus ring tetap kontras tinggi (`#F6F4EE`) di setiap blok gelap.
- **Logo di Latar Gelap (`WorkshopLogo.tsx`):** Karena `public/images/logo-motuba-mark.png` bergaris arang tua dan oranye karat, pada latar gelap `#161513` logo selalu ditampilkan di dalam plakat terang `#F6F4EE` tanpa membalik warna (`invert`), dan tidak diberi `loading="eager"` agar tidak menyaingi preload gambar hero LCP.
- **Anti-Slop Locks:** Nol eyebrow di atas heading, nol label `SLOT`, nol nomor non-sekuensial `01-04`, nol garis kiri dekoratif `border-l-2`, nol em dash, nol statistik/testimoni fiktif.

---

## 7. Ringkasan Alasan Keputusan Utama (R-31)

| Keputusan Desain | Alasan Satu Baris |
| --- | --- |
| Hybrid Dark-Anchor + Warm Garage Light | Memberi kesan otomotif tegas di header/hero/footer sekaligus menjaga keterbacaan ringan dan jujur untuk bengkel rumahan di terik matahari Bantul. |
| Aksen merah emblem `#B93122` + `#F06452` | Menjaga konsistensi satu aksen otomotif klasik dengan kontras WCAG AA terverifikasi di permukaan terang maupun gelap. |
| Hero photo-first tanpa kotak `SLOT` | Menonjolkan suasana garasi asli secara langsung sejak layar pertama tanpa kesan wireframe CMS atau SaaS. |
| Top Utility Bar berisi info buka Minggu & telepon | Mengangkat keunggulan utama bengkel (aktif hari Minggu dan kontak langsung) ke atas lipatan layar. |
| Penghapusan nomor `01-04` dan `border-l-2` | Menghilangkan ornamen template editorial agar hierarki lahir dari struktur kartu asimetris sesuai bobot layanan. |
| Galeri 1 kartu utama gelap + 3 kartu foto `4:3` | Menyamakan tinggi baris pendukung sehingga ritme scroll rapi di desktop maupun ponsel. |
