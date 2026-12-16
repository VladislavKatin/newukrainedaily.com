import type { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/site";

export const dynamic = "force-static";

// AI answer engines that search the web and link to their sources. Named
// explicitly so they keep access even if a later "*" rule gets stricter.
const aiSearchAgents = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "DuckAssistBot",
  "MistralAI-User"
];

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getBaseUrl();

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Form endpoints, not pages.
        disallow: ["/api/"]
      },
      {
        userAgent: aiSearchAgents,
        allow: "/",
        disallow: ["/api/"]
      }
    ],
    sitemap: [`${baseUrl}/sitemap.xml`, `${baseUrl}/news-sitemap.xml`, `${baseUrl}/world-sitemap.xml`]
  };
}
