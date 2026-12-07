import type { MetadataRoute } from "next";
import { SITE_URL, paymentAutomationPaths } from "@/data/cases";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    "",
    paymentAutomationPaths.pt,
    paymentAutomationPaths.en,
    "/contact",
  ].map((path) => ({ url: `${SITE_URL}${path}`, lastModified }));
}
