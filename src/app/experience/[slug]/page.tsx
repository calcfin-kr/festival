import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Pagination from "@/components/Pagination";
import PlaceCard from "@/components/PlaceCard";
import PhotoFill from "@/components/PhotoFill";
import { categoryPhoto, EXPERIENCE_CATEGORIES, findCategory } from "@/lib/experience";
import { getPlaces } from "@/lib/places";
import { REGION_ORDER } from "@/lib/regions";
import { NOINDEX } from "@/lib/seo";
import CategoryNav from "../CategoryNav";
import RegionSelect from "../RegionSelect";

export function generateStaticParams() {
  return EXPERIENCE_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/experience/[slug]">): Promise<Metadata> {
  "use cache";
  const { slug } = await params;
  const cat = findCategory(slug);
  return cat ? { title: `${cat.label} · 체험·여행정보`, description: `${cat.desc} 정보를 지역별로 찾아보세요.`, robots: NOINDEX } : { title: "체험·여행정보", robots: NOINDEX };
}

export default function ExperienceCategoryPage({ params, searchParams }: PageProps<"/experience/[slug]">) {
  return (
    <main className="flex-1">
      <Suspense fallback={<ListSkeleton />}>
        <CategoryResults params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

async function CategoryResults({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<SP> }) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const cat = findCategory(slug);
  if (!cat) notFound();

  const region = REGION_ORDER.includes(one(sp.region)) ? one(sp.region) : "";
  const page = Math.max(1, Number.parseInt(one(sp.page), 10) || 1);
  const data = await getPlaces(slug, region, page);
  if (!data) notFound();

  const basePath = `/experience/${slug}`;
  const hrefFor = (p: number) => {
    const q = new URLSearchParams();
    if (region) q.set("region", region);
    if (p > 1) q.set("page", String(p));
    const s = q.toString();
    return s ? `${basePath}?${s}` : basePath;
  };

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        {categoryPhoto(slug) && <PhotoFill photo={categoryPhoto(slug)!} priority overlay="bg-gradient-to-r from-black/75 via-black/45 to-black/10" />}
        <div className="relative mx-auto max-w-6xl px-4 py-10 md:py-12">
          <p className="text-sm text-white/80">체험·여행정보</p>
          <h1 className="mt-1 text-2xl font-extrabold md:text-3xl">{cat.label}</h1>
          <p className="mt-1 text-sm text-white/85">{cat.desc}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-6">
        <CategoryNav active={slug} region={region} />

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            {region || "전국"} <strong className="text-ink">{data.total.toLocaleString()}</strong>곳
            {data.total > 0 && ` · ${Math.min(page, data.totalPages)}/${data.totalPages} 페이지`}
          </p>
          <RegionSelect basePath={basePath} value={region} />
        </div>

        {data.items.length ? (
          <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {data.items.map((p) => (
              <li key={p.id}><PlaceCard p={p} /></li>
            ))}
          </ul>
        ) : (
          <div className="mt-5 rounded-2xl bg-soft py-16 text-center">
            <p className="text-3xl">🔍</p>
            <p className="mt-3 text-sm text-muted">
              {page > data.totalPages ? "없는 페이지예요." : `${region || "전국"}에 등록된 ${cat.label} 정보가 아직 없어요.`}
            </p>
          </div>
        )}

        {data.totalPages > 1 && <Pagination page={Math.min(page, data.totalPages)} totalPages={data.totalPages} hrefFor={hrefFor} />}

        <p className="mt-10 text-xs text-muted">여행 정보 출처: 한국관광공사 TourAPI · 대표 사진이 있는 곳만 보여드려요.</p>
      </div>
    </>
  );
}

function ListSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8" aria-busy="true" aria-label="여행 정보 불러오는 중">
      <div className="h-8 w-48 animate-pulse rounded bg-soft" />
      <div className="mt-6 h-10 w-full animate-pulse rounded-full bg-soft" />
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-line">
            <div className="aspect-[4/3] animate-pulse bg-soft" />
            <div className="space-y-2 p-4"><div className="h-4 w-3/4 animate-pulse rounded bg-soft" /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
