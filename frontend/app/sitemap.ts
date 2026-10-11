import { MetadataRoute } from "next";
import {
  fetchPublicServices,
  fetchPublicArticles,
  fetchPublicNavigations,
} from "@/lib/api";

export const dynamic = "force-dynamic";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://klinikameliamedika.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const urls = new Map<string, MetadataRoute.Sitemap[number]>();

  const add = (path: string, updatedAt?: string, priority = 0.7) => {
    if (!path || !path.startsWith("/")) return;
    urls.set(path, {
      url: `${baseUrl}${path}`,
      lastModified: updatedAt ? new Date(updatedAt) : new Date(),
      changeFrequency: "weekly",
      priority,
    });
  };

  add("/", undefined, 1.0);
  add("/products", undefined, 0.8);
  add("/articles", undefined, 0.8);

  const [servicesRes, articlesRes, navsRes] = await Promise.allSettled([
    fetchPublicServices(),
    fetchPublicArticles(),
    fetchPublicNavigations(),
  ]);

  if (servicesRes.status === "fulfilled") {
    for (const s of servicesRes.value) {
      add(`/services/${s.slug}`, s.updated_at, 0.9);
    }
  }

  if (articlesRes.status === "fulfilled") {
    for (const a of articlesRes.value) {
      if (a.is_published === false) continue;
      add(`/articles/${a.slug}`, a.updated_at || a.published_date, 0.6);
    }
  }

  // Internal links managed via CMS navigations (e.g. dynamic [slug] pages)
  if (navsRes.status === "fulfilled") {
    for (const n of navsRes.value) {
      const path = n.url?.startsWith(baseUrl)
        ? n.url.slice(baseUrl.length)
        : n.url;
      if (path?.startsWith("/") && !path.startsWith("/admin")) {
        add(path, n.updated_at);
      }
    }
  }

  return [...urls.values()];
}
