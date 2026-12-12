export interface WorkshopProfile {
  brandName: string;
  wordmarkTitle: string;
  wordmarkSubtitle: string;
  taglineLocation: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappE164: string;
  mapsUrl: string;
  address: string;
  plusCodeShort: string;
  plusCodeFull: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  routeLandmark: string;
  scheduleSummary: string;
}

export interface NavItem {
  label: string;
  href: `#${string}`;
}

export type ServiceSlug = "mesin" | "kelistrikan" | "bodi" | "variasi";

export interface ServiceItem {
  slug: ServiceSlug;
  title: string;
  summary: string;
  services: string[];
}

export interface HeroPhotoConfig {
  imageSrc: string;
  alt: string;
  width: number;
  height: number;
}

export interface GallerySlot {
  imageSrc: string;
  alt: string;
  carModel: string;
  workSummary: string;
  width: number;
  height: number;
  objectPosition?: string;
  featured?: boolean;
}

export interface GoogleReview {
  author: string;
  rating: number;
  comment: string;
  sourceLabel: string;
}

export const WORKSHOP_PROFILE: WorkshopProfile = {
  brandName: "Motuba Variation Workshop",
  wordmarkTitle: "Motuba Variation",
  wordmarkSubtitle: "Workshop, Srandakan",
  taglineLocation: "Srandakan, Bantul, Yogyakarta",
  phoneDisplay: "0838-7881-8557",
  phoneHref: "tel:+6283878818557",
  whatsappE164: "6283878818557",
  mapsUrl: "https://maps.app.goo.gl/x7qM7bokkogZkpKh8",
  address:
    "Jopaten RT 5, Kepunten, Poncosari, Kec. Srandakan, Kabupaten Bantul, Daerah Istimewa Yogyakarta 55762",
  plusCodeShort: "269Q+RV Poncosari",
  plusCodeFull:
    "269Q+RV Poncosari, Kabupaten Bantul, Daerah Istimewa Yogyakarta",
  coordinates: {
    lat: -7.9804125,
    lng: 110.2397199,
  },
  routeLandmark:
    "Di kawasan sekitar Jl. Kuwaru. Hubungi kami melalui WhatsApp jika membutuhkan petunjuk arah.",
  scheduleSummary:
    "Buka setiap Minggu. Untuk hari lain, silakan buat janji terlebih dahulu melalui WhatsApp.",
};

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Layanan", href: "#layanan" },
  { label: "Galeri Garapan", href: "#garapan" },
  { label: "Cara Konsultasi", href: "#keluhan" },
  { label: "Lokasi", href: "#lokasi" },
];

export const SERVICES: readonly ServiceItem[] = [
  {
    slug: "mesin",
    title: "Servis Mesin",
    summary: "Perawatan rutin dan pemeriksaan gangguan mesin.",
    services: [
      "Servis rutin / tune-up",
      "Servis karburator",
      "Servis sistem injeksi (EFI)",
      "Pembersihan throttle body",
      "Pemeriksaan mesin brebet atau susah hidup",
      "Penggantian filter oli dan busi",
      "Penyetelan klep",
      "Perbaikan sistem pendingin mesin / radiator dan overheat",
    ],
  },
  {
    slug: "kelistrikan",
    title: "Kelistrikan Mobil",
    summary: "Pemeriksaan dan penelusuran gangguan kelistrikan mobil.",
    services: [
      "Perbaikan sistem pengapian",
      "Perbaikan starter dan lampu mobil",
      "Perbaikan kabel dan instalasi listrik",
      "Pemeriksaan aki dan sistem pengisian",
      "Perbaikan sekring, relay, central lock, dan power window",
      "Troubleshooting kelistrikan",
    ],
  },
  {
    slug: "bodi",
    title: "Pengecatan dan Bodi",
    summary: "Pengecatan panel dan perapian bodi sesuai kondisi unit.",
    services: [
      "Cat full body",
      "Cat sebagian / panel",
      "Perbaikan penyok ringan",
      "Pendempulan dan perataan bodi",
      "Poles bodi mobil",
    ],
  },
  {
    slug: "variasi",
    title: "Variasi dan Modifikasi",
    summary: "Pemasangan aksesori dan penyesuaian tampilan mobil.",
    services: [
      "Pemasangan body kit",
      "Pemasangan aksesori mobil",
      "Pemasangan lampu variasi dan modifikasi lampu",
      "Pemasangan audio mobil",
    ],
  },
];

export const HERO_PHOTO: HeroPhotoConfig = {
  imageSrc: "/images/hero-garasi-motuba.jpg",
  alt: "Suasana garasi Motuba Variation Workshop di Srandakan, Bantul dengan unit Honda Civic dan kendaraan lain yang sedang ditangani",
  width: 1200,
  height: 900,
};

export const GALLERY_SLOTS: readonly GallerySlot[] = [
  {
    imageSrc: "/images/garapan-civic-wonder.jpg",
    alt: "Honda Civic Wonder hijau dengan kap mesin terbuka saat pengecekan ruang mesin di garasi Motuba Variation Workshop",
    carModel: "Honda Civic Wonder",
    workSummary:
      "Honda Civic Wonder dengan kap terbuka untuk pemeriksaan ruang mesin.",
    width: 1200,
    height: 1200,
    featured: true,
  },
  {
    imageSrc: "/images/garapan-ganti-kopling.jpg",
    alt: "Tangan mekanik memegang matahari kopling lama yang aus dengan unit kopling baru di meja bengkel",
    carModel: "Pekerjaan Kopling",
    workSummary: "Komponen kopling lama dan penggantinya sebelum pemasangan.",
    width: 900,
    height: 1200,
    objectPosition: "50% 42%",
  },
  {
    imageSrc: "/images/garapan-mesin-karburator.jpg",
    alt: "Ruang mesin mobil dengan karburator dan tutup klep terbuka saat pemeriksaan",
    carModel: "Servis Karburator",
    workSummary:
      "Pemeriksaan karburator dan ruang mesin dengan tutup klep terbuka.",
    width: 1120,
    height: 840,
  },
  {
    imageSrc: "/images/garapan-kelistrikan-kabel.jpg",
    alt: "Penelusuran kabel kelistrikan bawah dasbor dan rumah kunci kontak di garasi Motuba Variation Workshop",
    carModel: "Pemeriksaan Kelistrikan",
    workSummary: "Penelusuran kabel di bawah dasbor dan area kunci kontak.",
    width: 1120,
    height: 840,
  },
];

export const GOOGLE_REVIEWS_SUMMARY = {
  rating: 4.5,
  ratingDisplay: "4,5",
  reviewCount: 2,
  mapsUrl: WORKSHOP_PROFILE.mapsUrl,
};

export const GOOGLE_REVIEWS: readonly GoogleReview[] = [
  {
    author: "Marlen Sutopo",
    rating: 5,
    comment: "Free kopi sepusnya",
    sourceLabel: "Ulasan Google Maps",
  },
  {
    author: "Martalia Kanaka",
    rating: 4,
    comment: "handal mekaniknya..",
    sourceLabel: "Ulasan Google Maps",
  },
];

export const CONSULTATION_NEED_OPTIONS = [
  "Servis Mesin",
  "Kelistrikan Mobil",
  "Pengecatan dan Bodi",
  "Variasi dan Modifikasi",
  "Belum yakin, mau konsultasi dulu",
] as const;

export type ConsultationNeed = (typeof CONSULTATION_NEED_OPTIONS)[number];

export const CONSULTATION_DAY_OPTIONS = [
  "Hari Minggu",
  "Hari lain, janjian dulu via WA",
] as const;

export type ConsultationDay = (typeof CONSULTATION_DAY_OPTIONS)[number];

export const SERVICE_SLUG_TO_CONSULTATION: Record<
  ServiceSlug,
  ConsultationNeed
> = {
  mesin: "Servis Mesin",
  kelistrikan: "Kelistrikan Mobil",
  bodi: "Pengecatan dan Bodi",
  variasi: "Variasi dan Modifikasi",
};
