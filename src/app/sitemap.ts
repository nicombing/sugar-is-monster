import type { MetadataRoute } from "next";
import { SUGAR_MONSTERS } from "@/data/monsters";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://sugarismonster.my.id").replace(
  /\/$/,
  ""
);

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/panduan-orang-tua`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/episode`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.85,
    },
  ];

  const monsterRoutes: MetadataRoute.Sitemap = SUGAR_MONSTERS.map((monster) => ({
    url: `${SITE_URL}/monster/${monster.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  return [...staticRoutes, ...monsterRoutes];
}
