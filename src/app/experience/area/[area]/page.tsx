import type { Metadata } from "next";
import Link from "next/link";
import PhotoFill from "@/components/PhotoFill";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PlaceCard from "@/components/PlaceCard";
import SectionHeader from "@/components/SectionHeader";
import { getLocalSpots } from "@/lib/places";
import { AREAS, findArea } from "@/lib/regions";
import { NOINDEX } from "@/lib/seo";

export function generateStaticParams() {
  return AREAS.map((a) => ({ area: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experience/area/[area]">): Promise<Metadata> {
  "use cache";
  const { area } = await params;
  const a = findArea(area);
  return a
    ? { title: `${a.name} 추천 관광지`, description: `${a.regions.join("·")}의 대표 관광지를 둘러보세요.`, robots: NOINDEX }
    : { title: "권역별 추천 관광지", robots: NOINDEX };
}

export default function AreaPage({ params }: PageProps<"/experience/area/[area]">) {
  return (
    <main className="flex-1">
      <Suspense fallback={<AreaSkeleton />}>
        <AreaView params={params} />
      </Suspense>
    </main>
  );
}

async function AreaView({ params }: { params: Promise<{ area: string }> }) {
  const { area } = await params;
  const a = findArea(area);
  if (!a) notFound();

  // 시·도가 하나뿐인 권역은 한 섹션에 더 많이 보여줌
  const count = a.regions.length === 1 ? 12 : 8;

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <PhotoFill photo={a.photo} priority overlay="bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 md:py-14">
          <nav aria-label="현재 위치" className="text-xs text-white/80">
            <Link href="/" className="hover:text-white">홈</Link>
            <span className="mx-1.5">›</span>
            <Link href="/experience" className="hover:text-white">체험·여행정보</Link>
          </nav>
          <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">{a.name} 추천 관광지</h1>
          <p className="mt-2 text-sm text-white/90 md:text-base">{a.regions.join(" · ")}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-6">
        <nav aria-label="권역 선택" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {AREAS.map((x) => (
            <Link
              key={x.slug}
              href={`/experience/area/${x.slug}`}
              aria-current={x.slug === a.slug ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${x.slug === a.slug ? "bg-ink text-surface" : "bg-soft text-ink hover:bg-line"}`}
            >
              {x.name}
            </Link>
          ))}
        </nav>
      </div>

      {a.regions.map((r) => (
        <RegionSights key={r} region={r} count={count} />
      ))}

      <p className="mx-auto max-w-6xl px-4 pb-10 text-xs text-muted">여행 정보 출처: 한국관광공사 TourAPI · 대표 사진이 있는 곳 중 최근 정보가 바뀐 순이에요.</p>
    </>
  );
}

async function RegionSights({ region, count }: { region: string; count: number }) {
  const { items, total } = await getLocalSpots(region, undefined, "12", count);
  if (!items.length) return null;
  const q = encodeURIComponent(region);
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <SectionHeader
        title={region}
        sub={`관광지 ${total.toLocaleString()}곳`}
        href={`/experience/sight?region=${q}`}
        extra={<Link href={`/festival?region=${q}`} className="mt-1 inline-block text-xs font-semibold text-brand hover:underline">{region} 축제 보기 ›</Link>}
      />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {items.map((p) => (
          <li key={p.id}><PlaceCard p={p} /></li>
        ))}
      </ul>
    </section>
  );
}

function AreaSkeleton() {
  return (
    <div aria-busy="true" aria-label="관광지 불러오는 중">
      <div className="h-40 animate-pulse bg-soft" />
      <div className="mx-auto mt-6 grid max-w-6xl grid-cols-2 gap-4 px-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-soft" />)}
      </div>
    </div>
  );
}
