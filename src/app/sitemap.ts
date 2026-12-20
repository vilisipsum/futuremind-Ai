import type { MetadataRoute } from "next";
import { AGRA_LOCALITIES, SITE_CONFIG } from "@/lib/config";
import { ONLINE_CODING_PATH } from "@/lib/jsonld";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.siteUrl;
  const lastModified = new Date("2026-11-30T00:00:00.000Z");
  const searchPageUpdate = new Date("2026-12-16T00:00:00.000Z");

  const localityEntries: MetadataRoute.Sitemap = AGRA_LOCALITIES.map((loc) => ({
    url: `${baseUrl}/agra/${loc.slug}`,
    lastModified: searchPageUpdate,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified: searchPageUpdate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/winter-bootcamp`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/best-coding-classes-agra`,
      lastModified: searchPageUpdate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/cbse-icse-python-tuition-agra`,
      lastModified: searchPageUpdate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/music-guitar-classes-agra`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: baseUrl + ONLINE_CODING_PATH,
      lastModified: searchPageUpdate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: baseUrl + "/codelabs",
      lastModified: new Date("2026-12-18T00:00:00.000Z"),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...localityEntries,
    {
      url: `${baseUrl}/child-safety`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/cookies`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];
}
