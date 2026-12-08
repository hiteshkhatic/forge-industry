
import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/seo"
import { products } from "@/lib/company";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/products",
    "/capabilities",
    "/contact",
  ];

  const staticUrls: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${siteConfig.url}${page}`,
    changeFrequency: "monthly",
    priority: page === "" ? 1 : 0.8,
  }));

  const productUrls: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteConfig.url}/products/${product.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticUrls, ...productUrls];
}
