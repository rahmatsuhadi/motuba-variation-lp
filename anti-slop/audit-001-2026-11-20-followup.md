# Follow-Up Report Audit Antislop Mode 2: Motuba Variation Workshop

Tanggal: 2026-11-20
Laporan asal: [audit-001-2026-11-20.md](file:///home/mattz/project/motuba/anti-slop/audit-001-2026-11-20.md)
Cakupan disetujui pemilik: seluruh temuan nomor **1 sampai 13**.

---

## Ringkasan Perbaikan per Nomor

1. **Drawer mobile tidak lagi tertutup `MobileActionBar` (`HIGH`, `R-03`)**
   - `MobileNavDrawer` kini me-render backdrop dan dialog drawer lewat `createPortal(..., document.body)` dengan `z-50` dan `overflow-y-auto`, keluar dari stacking context `<header className="sticky top-0 z-30">`.
   - Terverifikasi visual: seluruh alamat di bagian bawah drawer tampil utuh di atas `MobileActionBar` (`z-40`).

2. **Fokus keyboard kembali ke tombol `Menu` sesudah `Escape` (`HIGH`, `R-32`)**
   - Mengganti pola `requestAnimationFrame` di `MobileNavDrawer` dengan `wasOpenRef` dan `restoreFocusRef` pada siklus commit React sehingga penutupan via `Escape`, tombol `Tutup`, maupun klik backdrop mengembalikan fokus langsung ke tombol `Menu`.
   - Terverifikasi DOM Playwright: setelah menekan `Escape`, `drawerOpen === false` dan `document.activeElement` kembali ke `<button aria-controls="mobile-nav-drawer">Menu</button>`.

3. **Nol overflow horizontal di `375px` saat zoom teks `200%` (`HIGH`, `R-03`, `R-39`)**
   - Menambahkan `flex-wrap lg:flex-nowrap`, `min-w-0`, serta padding horizontal mobile yang ringkas pada `SiteHeader`, `WorkshopLogo`, dan tombol `Menu`.
   - Terverifikasi Playwright pada `375px`: `scrollWidth` tetap `360px` (`<= 375px`) baik pada `100%` maupun `200%` `fontSize`.

4. **Breakpoint navbar desktop naik ke `lg:` (`1024px`) (`HIGH`, `R-03`)**
   - Memindahkan tampilan nav desktop & CTA `Chat WhatsApp` dari `md:` ke `lg:` disertai `whitespace-nowrap`, sementara tablet `768px` memakai tombol `Menu` dan drawer.
   - Terverifikasi visual dan DOM di `768x1024`: `menuBtnVisible === true`, `desktopNavVisible === false`, tanpa pembungkusan teks 2 baris.

5. **Status fallback form WhatsApp akurat (`HIGH`, `R-27`, `R-36`)**
   - Menghapus deteksi keliru `popupBlocked: opened === null` akibat flag `"noopener,noreferrer"` pada `ConsultationForm` dan menggantinya dengan satu pesan status jujur beserta pratinjau pesan, tombol manual, dan tombol salin.

6. **Target sentuh tautan `"Lokasi"` dan daftar footer memenuhi minimal `44x44` px (`HIGH`, `R-03`)**
   - Menambahkan `min-h-11 min-w-11 px-1 -mx-1` pada seluruh tautan di `SiteFooter` serta jarak vertikal `space-y-2` (`8px`).
   - Terverifikasi Playwright pada `1280px`, `768px`, dan `375px`: `smallTargets: []`.

7. **Tata letak `GallerySection` di tablet `768px` seimbang `2x2` (`HIGH`, `R-03`)**
   - Menghapus `sm:col-span-2` pada `SLOT 01` di `GallerySection` sehingga di `768px` keempat slot tampil simetris `2x2` tanpa menyisakan `SLOT 04` yatim, sementara desktop (`>= 1024px`) tetap asimetris (`7+5`, `6+6`).

8. **Enam label eyebrow ALL-CAPS mono di atas heading dihapus (`MEDIUM`, `R-06`, `R-09`)**
   - Menghapus `LEMBAR LAYANAN`, `DOKUMENTASI UNIT`, `JANJIAN & KONSULTASI`, `ULASAN GOOGLE MAPS`, `LOKASI & PATOKAN RUTE`, dan `PENGINGAT JANJIAN`.

9. **Baris lokasi monospace di atas `<h1>` Hero dihapus (`MEDIUM`, `R-06`, `R-09`)**
   - Memasukkan detail `"Jopaten RT 5"` langsung ke awal kalimat subjudul hero sehingga area di atas `<h1>` bersih.

10. **Kode Strip Info diseragamkan ke `01`, `02`, `03` (`MEDIUM`, `R-06`)**
    - Mengganti kode `LOC`, `JAM`, `JMP` menjadi `01`, `02`, `03` di `src/data/workshop.ts` agar selaras dengan penomoran lembar layanan.

11. **SVG placeholder `16:10` khusus untuk `SLOT 01` (`LOW`, `C-4`, `R-31`)**
    - Menambahkan `public/images/placeholder-slot-wide.svg` (`800x500`) dan menghubungkannya ke `GALLERY_SLOTS[0]` sehingga seluruh bracket sudut tampil utuh.

12. **Nomor telepon `0838-7881-8557` di footer utuh 1 baris (`LOW`, `C-4`, `R-31`)**
    - Membungkus nomor telepon pada link `Chat WhatsApp` footer dengan `<span className="whitespace-nowrap">`.

13. **Kartu pengingat WA di `LocationSection` punya tombol WhatsApp utama (`LOW`, `C-1`, `R-31`)**
    - Menambahkan tautan `Chat WhatsApp Dulu` sebagai aksi aksen utama (`bg-accent`) dan mengembalikan `Buka Rute di Google Maps` ke gaya sekunder berbingkai garis.

---

## Verifikasi Ulang Pasca-Perbaikan

- `pnpm format`: 25 file terformat.
- `pnpm lint` (`biome check`): 25 file diperiksa, 0 error, 0 warning.
- `pnpm build` (Next.js 16.4.6 Turbopack): compile dan prerender statis `/` dan `/_not-found` lulus bersih.
- `grep -rn "—" src/ public/images/`: `ZERO_EM_DASH_OK`.
- Playwright live server (`pnpm start -p 3199`):
  - Console browser: 0 error, 0 warning.
  - Desktop `1280x800`: `scrollWidth = 1280`, `smallTargets = []`, `h1Count = 1`.
  - Tablet `768x1024`: `scrollWidth = 753`, `smallTargets = []`, galeri `2x2` seimbang.
  - Mobile `375x812`: `scrollWidth100 = 360`, `scrollWidth200 = 360`, `smallTargets = []`, `footerBottomClearancePx = 22`, `Escape` focus restore = `true`.
