import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DAMAC Living App: Monthly Sustainability Series",
    short_name: "DAMAC Sustainability",
    description:
      "Monthly Sustainability Series proposal, 4-month editorial plan, and IoM budget brief for DAMAC Living.",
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
