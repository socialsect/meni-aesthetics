import type { MetadataRoute } from "next";
import { details } from "@/components/treatments";

const site = "https://meni-aesthetics.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/treatments", "/results", "/about", "/contact"];
  return [
    ...pages.map((path) => ({ url: `${site}${path}`, priority: path ? 0.8 : 1 })),
    ...details.map((d) => ({ url: `${site}/treatments/${d.slug}`, priority: 0.7 })),
  ];
}
