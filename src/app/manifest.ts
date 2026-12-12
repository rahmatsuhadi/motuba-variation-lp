import type { MetadataRoute } from "next";
import { WORKSHOP_PROFILE } from "@/data/workshop";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: WORKSHOP_PROFILE.brandName,
    short_name: WORKSHOP_PROFILE.wordmarkTitle,
    description:
      "Bengkel mobil rumahan di Srandakan, Bantul. Konsultasi servis mesin, kelistrikan, bodi, dan variasi melalui WhatsApp.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6f5f1",
    theme_color: "#161513",
    lang: "id",
    icons: [
      {
        src: "/icon.png",
        sizes: "256x256",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
