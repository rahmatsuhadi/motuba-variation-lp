import { CopyButton } from "@/components/ui/CopyButton";
import { WORKSHOP_PROFILE } from "@/data/workshop";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function LocationSection() {
  const whatsappUrl = buildGeneralWhatsAppUrl(WORKSHOP_PROFILE.whatsappE164);

  return (
    <section
      id="lokasi"
      aria-labelledby="lokasi-heading"
      className="border-t border-border bg-surface py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1160px] grid-cols-1 gap-9 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="text-sm font-semibold text-accent">
            Bantul, Yogyakarta
          </p>
          <h2
            id="lokasi-heading"
            className="mt-2 max-w-[15ch] font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.02em] text-ink"
          >
            Motuba Variation Workshop
          </h2>
          <p className="mt-3 font-display text-2xl font-semibold text-ink-muted">
            Bengkel mobil di Srandakan
          </p>

          <dl className="mt-7 divide-y divide-border border-y border-border">
            <div className="py-4">
              <dt className="text-xs font-semibold text-ink-muted">
                Alamat lengkap
              </dt>
              <dd className="mt-1.5 text-base leading-relaxed text-ink">
                <address className="not-italic">
                  {WORKSHOP_PROFILE.address}
                </address>
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold text-ink-muted">
                  Patokan
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink">
                  {WORKSHOP_PROFILE.routeLandmark}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-ink-muted">
                  Plus Code Google Maps
                </dt>
                <dd className="mt-1.5 font-mono text-sm font-medium text-ink">
                  {WORKSHOP_PROFILE.plusCodeShort}
                </dd>
                <p className="mt-1 font-mono text-xs text-ink-muted">
                  {WORKSHOP_PROFILE.coordinates.lat},{" "}
                  {WORKSHOP_PROFILE.coordinates.lng}
                </p>
              </div>
            </div>
          </dl>

          <div className="mt-4 flex flex-wrap gap-3">
            <CopyButton value={WORKSHOP_PROFILE.address} label="Salin alamat" />
            <CopyButton
              value={WORKSHOP_PROFILE.plusCodeFull}
              label="Salin Plus Code"
            />
          </div>
        </div>

        <aside className="dark-surface flex flex-col justify-between bg-asphalt p-6 text-on-dark sm:p-8 lg:col-span-5">
          <div>
            <p className="text-sm font-semibold text-on-dark-muted">
              Kunjungan bengkel
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold leading-tight text-on-dark sm:text-4xl">
              Atur waktu sebelum berangkat
            </h3>
            <p className="mt-4 text-sm leading-[1.7] text-on-dark-muted sm:text-base">
              {WORKSHOP_PROFILE.scheduleSummary}
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={WORKSHOP_PROFILE.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-[4px] border border-on-dark/45 bg-asphalt-elevated px-5 py-3 text-sm font-semibold text-on-dark transition-colors duration-150 hover:border-on-dark hover:bg-asphalt active:bg-asphalt"
            >
              Buka tujuan di Google Maps
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-[4px] bg-accent px-5 py-3 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:bg-accent-hover"
            >
              Atur kunjungan lewat WhatsApp
            </a>
            <a
              href={WORKSHOP_PROFILE.phoneHref}
              className="inline-flex min-h-11 items-center justify-center text-sm font-medium text-on-dark-muted transition-colors duration-150 hover:text-on-dark"
            >
              Telepon {WORKSHOP_PROFILE.phoneDisplay}
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
