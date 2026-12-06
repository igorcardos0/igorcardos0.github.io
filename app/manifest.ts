import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Igor de Souza Cardoso — Engenheiro de Software Full Stack",
    short_name: "Igor Cardoso",
    description: "Portfólio de Igor de Souza Cardoso, engenheiro de software full stack: back-end, APIs, pagamentos e AWS.",
    start_url: "/",
    display: "standalone",
    background_color: "#111111",
    theme_color: "#111111",
    lang: "pt-BR",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
