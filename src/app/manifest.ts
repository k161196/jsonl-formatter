import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "JSONL Formatter",
    short_name: "JSONL Formatter",
    description:
      "Validate JSONL and instantly format each line as readable JSON sections.",
    start_url: "/jsonl-formatter/",
    scope: "/jsonl-formatter/",
    display: "standalone",
    background_color: "#f4f2ea",
    theme_color: "#0f636e",
    icons: [
      {
        src: "/jsonl-formatter/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
