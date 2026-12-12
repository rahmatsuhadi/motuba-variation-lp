import Image from "next/image";
import { GALLERY_SLOTS } from "@/data/workshop";

export function GallerySection() {
  const [featuredWork, clutchWork, carburetorWork, electricalWork] =
    GALLERY_SLOTS;

  return (
    <section
      id="garapan"
      aria-labelledby="garapan-heading"
      className="bg-surface py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end md:gap-8">
          <h2
            id="garapan-heading"
            className="font-display text-[clamp(2rem,3.2vw+0.85rem,3rem)] font-bold leading-[1.05] text-ink md:col-span-7"
          >
            Catatan dari ruang kerja
          </h2>
          <p className="max-w-[48ch] text-sm leading-relaxed text-ink-muted sm:text-base md:col-span-5">
            Beberapa pekerjaan yang terdokumentasi di garasi Motuba. Kondisi dan
            kebutuhan setiap mobil dibicarakan saat pemeriksaan.
          </p>
        </div>

        {featuredWork ? (
          <figure className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-8">
            <div className="relative aspect-[4/3] overflow-hidden bg-asphalt-elevated md:col-span-8 md:aspect-[16/10]">
              <Image
                src={featuredWork.imageSrc}
                alt={featuredWork.alt}
                width={featuredWork.width}
                height={featuredWork.height}
                sizes="(max-width: 767px) 100vw, 760px"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
              />
            </div>
            <figcaption className="flex flex-col justify-end border-t border-border pt-4 md:col-span-4 md:border-t-0 md:border-l md:pl-6 md:pt-0">
              <p className="text-xs font-semibold text-ink-muted">
                Pemeriksaan ruang mesin
              </p>
              <h3 className="mt-2 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                {featuredWork.carModel}
              </h3>
              <p className="mt-3 text-sm leading-[1.7] text-ink-muted sm:text-base">
                {featuredWork.workSummary}
              </p>
            </figcaption>
          </figure>
        ) : null}

        <div className="mt-10 grid grid-cols-1 gap-x-7 gap-y-8 border-t border-border pt-7 sm:grid-cols-2 lg:grid-cols-3">
          {[clutchWork, carburetorWork, electricalWork]
            .filter((item) => item !== undefined)
            .map((item) => (
              <figure key={item.carModel} className="min-w-0">
                <div className="relative aspect-[4/3] overflow-hidden bg-asphalt-elevated">
                  <Image
                    src={item.imageSrc}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 360px"
                    loading="lazy"
                    style={
                      item.objectPosition
                        ? { objectPosition: item.objectPosition }
                        : undefined
                    }
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.025] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                </div>
                <figcaption className="pt-3">
                  <h3 className="font-display text-2xl font-bold leading-tight text-ink">
                    {item.carModel}
                  </h3>
                  <p className="mt-1.5 max-w-[42ch] text-sm leading-relaxed text-ink-muted">
                    {item.workSummary}
                  </p>
                </figcaption>
              </figure>
            ))}
        </div>
      </div>
    </section>
  );
}
