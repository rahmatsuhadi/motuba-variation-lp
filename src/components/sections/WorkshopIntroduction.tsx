import { WORKSHOP_PROFILE } from "@/data/workshop";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function WorkshopIntroduction() {
  const whatsappUrl = buildGeneralWhatsAppUrl(WORKSHOP_PROFILE.whatsappE164);

  return (
    <section
      aria-labelledby="workshop-introduction-heading"
      className="border-b border-border bg-canvas py-14 sm:py-18 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-8 px-4 sm:px-6 md:grid-cols-12 md:gap-10 lg:px-8">
        <div className="md:col-span-8">
          <h2
            id="workshop-introduction-heading"
            className="max-w-[24ch] font-display text-[clamp(2rem,4.8vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.02em] text-ink"
          >
            Bengkel mobil rumahan, komunikasi lebih dekat.
          </h2>
          <div className="mt-5 max-w-[60ch] space-y-2.5 text-base leading-[1.65] text-ink-muted sm:text-[1.0625rem]">
            <p>
              Motuba Variation adalah bengkel mobil rumahan di Srandakan,
              Bantul. Kami menangani berbagai kebutuhan perbaikan mobil. Kamu
              bisa berkonsultasi langsung soal keluhan sebelum datang.
            </p>
            <p>
              Kami berpengalaman menangani berbagai jenis dan tahun kendaraan,
              termasuk mobil lawas.
            </p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex min-h-11 items-center text-sm font-semibold text-ink underline decoration-accent underline-offset-4 transition-colors duration-150 hover:text-accent"
          >
            Ceritakan keluhan mobilmu melalui WhatsApp
          </a>
        </div>

        <aside className="space-y-6 border-t border-border pt-5 md:col-span-4 md:self-center md:space-y-8 md:border-t-0 md:border-l md:py-2 md:pl-7">
          <section aria-labelledby="introduction-location-heading">
            <h3
              id="introduction-location-heading"
              className="font-display text-xl font-bold text-ink"
            >
              Lokasi Bengkel
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              {WORKSHOP_PROFILE.taglineLocation}.
            </p>
          </section>

          <section aria-labelledby="introduction-visit-heading">
            <h3
              id="introduction-visit-heading"
              className="font-display text-xl font-bold text-ink"
            >
              Waktu Kunjungan
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              {WORKSHOP_PROFILE.scheduleSummary}
            </p>
          </section>
        </aside>
      </div>
    </section>
  );
}
