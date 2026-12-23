import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-23");
  return [
    {
      url: "https://anjai-portfolio.vercel.app/",
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: "https://anjai-portfolio.vercel.app/Anjai_S_VAPT_Resume.pdf",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: "https://anjai-portfolio.vercel.app/Anjai_S_AppSec_Resume.pdf",
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
  ];
}
