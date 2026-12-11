import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import FestivalCard from "@/components/FestivalCard";
import PageHeader from "@/components/PageHeader";
import Pagination from "@/components/Pagination";
import PlaceCard from "@/components/PlaceCard";
import { searchPlaces } from "@/lib/places";
import { getFestivalsSafe } from "@/lib/tourapi";

export const metadata: Metadata = { title: "검색", robots: { index: false } };

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
const norm = (s: string) => s.replace(/\s+/g, "").toLowerCase();
const SUGGEST = ["불꽃", "크리스마스", "한옥", "온천", "얼음낚시", "수목원"];
const MAX_FESTIVALS = 24;

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <main className="flex-1">
      <PageHeader title="검색" />
      <Suspense fallback={<div className="mx-auto h-64 max-w-6xl animate-pulse px-4 py-8" aria-busy="true" />}>
        <SearchResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function SearchResults({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const q = one(sp.q).trim().slice(0, 50);
  const page = Math.max(1, Number.parseInt(one(sp.page), 10) || 1);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <form action="/search" role="search" className="flex max-w-xl gap-2">
        <label className="flex-1">
          <span className="sr-only">검색어</span>
          <input
            name="q"
            type="search"
            defaultValue={q}
            placeholder="축제, 지역, 체험을 검색해 보세요"
            className="h-11 w-full rounded-full border border-line bg-soft px-4 text-sm outline-none focus:border-brand focus:bg-surface"
          />
        </label>
        <button type="submit" className="h-11 shrink-0 rounded-full bg-brand px-5 text-sm font-bold text-white hover:bg-brand-dark">검색</button>
      </form>

      {q ? <Results q={q} page={page} /> : <Suggestions />}
    </div>
  );
}

async function Results({ q, page }: { q: string; page: number }) {
  const [feed, places] = await Promise.all([getFestivalsSafe(), searchPlaces(q, page)]);
  const key = norm(q);
  const festivals = page === 1 ? feed.items.filter((f) => norm(f.title).includes(key) || norm(f.place).includes(key)) : [];

  const hrefFor = (p: number) => `/search?${new URLSearchParams({ q, ...(p > 1 ? { page: String(p) } : {}) })}`;
  const nothing = page === 1 && festivals.length === 0 && places.total === 0;

  if (nothing) {
    return (
      <div className="mt-8 rounded-2xl bg-soft py-16 text-center">
        <p className="text-3xl">🔍</p>
        <p className="mt-3 text-sm text-muted">&apos;{q}&apos;에 대한 검색 결과가 없어요. 다른 검색어로 찾아보세요.</p>
        <SuggestLinks className="mt-5 justify-center" />
      </div>
    );
  }

  return (
    <>
      {festivals.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-4 text-lg font-bold text-ink md:text-xl">
            축제·행사 <span className="text-brand">{festivals.length}</span>
            <span className="ml-2 text-xs font-normal text-muted">진행 중이거나 예정된 축제</span>
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {festivals.slice(0, MAX_FESTIVALS).map((f) => (
              <li key={f.id}><FestivalCard f={f} layout="grid" /></li>
            ))}
          </ul>
          {festivals.length > MAX_FESTIVALS && <p className="mt-3 text-xs text-muted">상위 {MAX_FESTIVALS}건만 보여드려요. 검색어를 더 구체적으로 입력해 보세요.</p>}
        </section>
      )}

      <section className="mt-10">
        <h2 className="mb-4 text-lg font-bold text-ink md:text-xl">
          여행정보 <span className="text-brand">{places.total.toLocaleString()}</span>
        </h2>
        {places.items.length ? (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {places.items.map((p) => (
              <li key={p.id}><PlaceCard p={p} /></li>
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl bg-soft py-10 text-center text-sm text-muted">{page > places.totalPages ? "없는 페이지예요." : "관련 여행정보가 없어요."}</p>
        )}
        {places.totalPages > 1 && <Pagination page={Math.min(page, places.totalPages)} totalPages={places.totalPages} hrefFor={hrefFor} />}
      </section>

      <p className="mt-10 text-xs text-muted">정보 출처: 한국관광공사 TourAPI</p>
    </>
  );
}

function Suggestions() {
  return (
    <div className="mt-8">
      <p className="text-sm font-semibold text-ink">이런 검색어는 어때요?</p>
      <SuggestLinks className="mt-3" />
    </div>
  );
}

function SuggestLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {SUGGEST.map((s) => (
        <Link key={s} href={`/search?q=${encodeURIComponent(s)}`} className="rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink ring-1 ring-line hover:ring-brand">
          #{s}
        </Link>
      ))}
    </div>
  );
}
