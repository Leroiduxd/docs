import type { MetadataRoute } from "next";
import { ALL_DOC_PAGES } from "@/lib/navigation";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://docs.brokex.trade";
  return [
    { url: baseUrl, lastModified: new Date() },
    ...ALL_DOC_PAGES.map((p) => ({
      url: `${baseUrl}${p.href}`,
      lastModified: new Date(),
    })),
  ];
}
