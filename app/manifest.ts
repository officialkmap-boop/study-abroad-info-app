import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Nexa Abroad",
    short_name: "Nexa Abroad",
    description:
      "Bangladesh-first destination research, scholarship discovery, cost planning, consultancy comparison, and source-backed student guidance.",
    start_url: "/",
    display: "standalone",
    background_color: "#f7f4ee",
    theme_color: "#17594a",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
