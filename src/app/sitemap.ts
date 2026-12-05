import type { MetadataRoute } from "next";
import { GUIDES } from "@/data/guides";
import { NOTICES } from "@/data/notices";
import { SITE_URL } from "@/lib/ads";
import { EXPERIENCE_CATEGORIES } from "@/lib/experience";
import { AREAS } from "@/lib/regions";
import { FESTIVAL_THEMES, MBTI_TRIPS } from "@/lib/themes";
import { getFestivals } from "@/lib/tourapi";

// 검색엔진·애드센스 심사용 사이트 지도. 축제 목록이 바뀌면 함께 갱신됨 (getFestivals 캐시 주기)
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const feed = await getFestivals();
  const page = (path: string, priority = 0.6): MetadataRoute.Sitemap[number] => ({ url: `${SITE_URL}${path}`, priority });

  return [
    page("/", 1),
    page("/festival", 0.9),
    page("/map", 0.8),
    page("/experience", 0.8),
    page("/theme", 0.8),
    page("/theme/local", 0.7),
    page("/theme/mbti", 0.7),
    ...FESTIVAL_THEMES.map((t) => page(`/theme/${t.slug}`, 0.7)),
    ...MBTI_TRIPS.map((m) => page(`/theme/mbti/${m.type.toLowerCase()}`, 0.5)),
    ...EXPERIENCE_CATEGORIES.map((c) => page(`/experience/${c.slug}`, 0.6)),
    ...AREAS.map((a) => page(`/experience/area/${a.slug}`, 0.6)),
    ...feed.items.map((f) => page(`/festival/${f.id}`, 0.7)),
    page("/guide", 0.8),
    ...GUIDES.map((g) => ({ ...page(`/guide/${g.slug}`, 0.7), lastModified: g.date })),
    page("/notice", 0.4),
    ...NOTICES.map((n) => ({ ...page(`/notice/${n.id}`, 0.3), lastModified: n.date })),
    page("/contact", 0.3),
    page("/terms", 0.2),
    page("/privacy", 0.2),
    page("/copyright", 0.2),
  ];
}
