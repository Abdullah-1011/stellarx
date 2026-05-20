import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://stellarx.netlify.app";

  const pages = [
    "",
    "/services",
    "/services/marketing",
    "/services/web-development",
    "/services/social-media",
    "/services/print-design",
    "/services/motion-graphics",
    "/services/video-editing",
    "/portfolio",
    "/about",
    "/contact",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const lang of ["ar", "en"] as const) {
    for (const page of pages) {
      entries.push({
        url: `${baseUrl}/${lang}${page}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: page === "" ? 1 : 0.8,
      });
    }
  }

  return entries;
}
