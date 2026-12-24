import type { MetadataRoute } from "next";
import { findFestivalNote } from "@/data/festivalNotes";
import { GUIDES } from "@/data/guides";
import { NOTICES } from "@/data/notices";
import { SITE_URL } from "@/lib/ads";
import { INDEX_ALL_FESTIVALS } from "@/lib/seo";
import { FESTIVAL_THEMES } from "@/lib/themes";
import { getFestivals } from "@/lib/tourapi";

// 검색에 노출할 페이지만 넣음 — noindex를 붙인 페이지(관광지·MBTI 유형·카테고리·권역, 해설 없는 축제)는 제외 (src/lib/seo.ts)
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
    ...feed.items.flatMap((f) => {
      const note = findFestivalNote(f.id);
      if (!note && !INDEX_ALL_FESTIVALS) return [];
      return [{ ...page(`/festival/${f.id}`, 0.8), ...(note && { lastModified: note.checked }) }];
    }),
    page("/guide", 0.8),
    ...GUIDES.map((g) => ({ ...page(`/guide/${g.slug}`, 0.7), lastModified: g.updated ?? g.date })),
    page("/notice", 0.4),
    ...NOTICES.map((n) => ({ ...page(`/notice/${n.id}`, 0.3), lastModified: n.date })),
    page("/about", 0.4),
    page("/contact", 0.3),
    page("/terms", 0.2),
    page("/privacy", 0.2),
    page("/copyright", 0.2),
  ];
}
