import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
      },
    ],
    sitemap: "https://domgermano.dev/sitemap.xml",
    host: "https://domgermano.dev",
  };
}
