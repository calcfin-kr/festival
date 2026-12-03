import Link from "next/link";
import { EXPERIENCE_CATEGORIES } from "@/lib/experience";

/** 카테고리 탭 (가로 스크롤). 지역 필터는 카테고리를 바꿔도 유지 */
export default function CategoryNav({ active, region }: { active?: string; region?: string }) {
  const q = region ? `?region=${encodeURIComponent(region)}` : "";
  return (
    <nav aria-label="체험·여행 카테고리" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
      <Link
        href="/experience"
        aria-current={!active ? "page" : undefined}
        className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${!active ? "bg-ink text-surface" : "bg-soft text-ink hover:bg-line"}`}
      >
        전체
      </Link>
      {EXPERIENCE_CATEGORIES.map((c) => (
        <Link
          key={c.slug}
          href={`/experience/${c.slug}${q}`}
          aria-current={active === c.slug ? "page" : undefined}
          className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${active === c.slug ? "bg-ink text-surface" : "bg-soft text-ink hover:bg-line"}`}
        >
          {c.label}
        </Link>
      ))}
    </nav>
  );
}
