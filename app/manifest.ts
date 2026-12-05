import type { MetadataRoute } from "next";
import {agencyDescription} from "@/lib/services";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MARCA WEB",
    short_name: "MARCA WEB",
    description: agencyDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#faf9f7",
    theme_color: "#0d2a3f",
    lang: "pt-BR",
    icons: [
      { src: "/favicon.webp", sizes: "any", type: "image/webp" },

    ],
  };
}
