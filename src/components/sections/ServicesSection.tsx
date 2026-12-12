import { SERVICES, WORKSHOP_PROFILE } from "@/data/workshop";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function ServicesSection() {
  const whatsappUrl = buildGeneralWhatsAppUrl(WORKSHOP_PROFILE.whatsappE164);

  return (
    <section
      id="layanan"
      aria-labelledby="layanan-heading"
      className="bg-canvas py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end md:gap-8">
          <h2
            id="layanan-heading"
            className="font-display text-[clamp(2rem,3.2vw+0.85rem,3rem)] font-bold leading-[1.05] text-ink md:col-span-6"
          >
            Pekerjaan yang bisa dibicarakan
          </h2>
          <p className="max-w-[52ch] text-sm leading-relaxed text-ink-muted sm:text-base md:col-span-6 md:justify-self-end">
            Kesesuaian pekerjaan bergantung pada tipe kendaraan, kondisi unit,
            dan kemampuan bengkel. Konsultasikan dulu sebelum mengatur
            pemeriksaan.
          </p>
        </div>

        <div className="mt-9 border-t border-border">
          {SERVICES.map((service, index) => (
            <article
              key={service.slug}
              className="grid grid-cols-1 gap-4 border-b border-border py-6 md:grid-cols-12 md:gap-8 md:py-7"
            >
              <div className="md:col-span-4">
                <p className="font-mono text-xs font-medium text-ink-muted">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
                  {service.title}
                </h3>
                <p className="mt-2 max-w-[38ch] text-sm leading-relaxed text-ink-muted">
                  {service.summary}
                </p>
              </div>
              <ul className="grid grid-cols-1 gap-x-8 gap-y-2 text-sm leading-relaxed text-ink sm:grid-cols-2 md:col-span-8 md:pt-5">
                {service.services.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-[0.62rem] h-1 w-1 shrink-0 rounded-full bg-accent"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[54ch] text-sm leading-relaxed text-ink-muted">
            Sebutkan tipe dan tahun mobil. Mekanik akan membahas kebutuhan serta
            jadwal pemeriksaan bersama Anda.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 w-full items-center justify-center rounded-[4px] bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors duration-150 hover:bg-accent-hover active:bg-accent-hover sm:w-auto"
          >
            Konsultasi layanan via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
