import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { jobs } from "@/lib/jobs";

const BASE_URL = "https://www.sodchuen2528shop.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/products",
    "/cart",
    "/contact",
    "/careers",
    "/privacy",
    "/shipping",
    "/returns",
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const productRoutes = products.map((p) => ({
    url: `${BASE_URL}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const careerRoutes = jobs.map((job) => ({
    url: `${BASE_URL}/careers/${job.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...productRoutes, ...careerRoutes];
}
