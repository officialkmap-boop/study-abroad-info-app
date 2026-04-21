import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "StudyJatra",
    short_name: "StudyJatra",
    description:
      "Bangladesh-first destination research, scholarship discovery, cost planning, and source-backed student guidance.",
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
