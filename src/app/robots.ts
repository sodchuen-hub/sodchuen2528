import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/admin", "/cart", "/checkout", "/payment"] },
    ],
    sitemap: "https://www.sodchuen2528shop.com/sitemap.xml",
  };
}
