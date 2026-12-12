import { ConsultationForm } from "@/components/sections/ConsultationForm";

const CONSULTATION_STEPS = [
  "Ceritakan kebutuhan atau keluhan mobil.",
  "Konsultasikan melalui WhatsApp.",
  "Atur jadwal pemeriksaan atau kunjungan.",
  "Diskusikan kebutuhan pengerjaan secara langsung.",
] as const;

export function ConsultationSection() {
  return (
    <section
      id="keluhan"
      aria-labelledby="keluhan-heading"
      className="border-y border-border bg-surface py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end md:gap-8">
          <h2
            id="keluhan-heading"
            className="font-display text-[clamp(2rem,3.2vw+0.85rem,3rem)] font-bold leading-[1.05] text-ink md:col-span-6"
          >
            Mulai dari percakapan
          </h2>
          <p className="max-w-[52ch] text-sm leading-relaxed text-ink-muted sm:text-base md:col-span-6 md:justify-self-end">
            Sampaikan kebutuhan mobil, lalu atur pemeriksaan bersama mekanik
            melalui WhatsApp.
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 divide-y divide-border border-y border-border sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {CONSULTATION_STEPS.map((step, index) => (
            <li key={step} className="py-4 sm:px-5 sm:first:pl-0 lg:py-5">
              <span
                aria-hidden="true"
                className="font-display text-3xl font-bold text-accent"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-2 max-w-[24ch] text-sm font-semibold leading-relaxed text-ink">
                {step}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h3 className="font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
              Siapkan pesan konsultasi
            </h3>
            <p className="mt-3 max-w-[48ch] text-sm leading-[1.7] text-ink-muted sm:text-base">
              Form ini menyusun tipe mobil, layanan yang dibutuhkan, rencana
              hari, dan catatan keluhan menjadi pesan WhatsApp.
            </p>
          </div>
          <div className="lg:col-span-8">
            <ConsultationForm />
          </div>
        </div>
      </div>
    </section>
  );
}
