import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FestMagic",
    short_name: "FestMagic",
    description:
      "Personal Christmas and New Year greetings in English, Tamil and Hindi.",
    start_url: "/",
    display: "browser",
    background_color: "#051334",
    theme_color: "#051334",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
