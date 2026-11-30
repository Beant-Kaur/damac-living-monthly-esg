import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DAMAC Living App: Monthly ESG Series",
    short_name: "DAMAC ESG",
    description:
      "Monthly ESG Series proposal and weekly resident content showcase for DAMAC Living.",
    start_url: "/",
    display: "standalone",
    background_color: "#F8F9FA",
    theme_color: "#121417",
    orientation: "any",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
