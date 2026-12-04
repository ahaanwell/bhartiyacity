import {
  NIKOO_HOMES_11_URL,
  NIKOO_HOMES_9_URL,
  PROJECT_URL,
  SITE_URL,
} from "@/lib/seo";

export default function sitemap() {
  return [
    {
      url: SITE_URL,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: PROJECT_URL,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: NIKOO_HOMES_11_URL,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: NIKOO_HOMES_9_URL,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/disclaimer`,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
