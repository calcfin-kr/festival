import type { Metadata } from "next";
import Link from "next/link";
import PhotoFill from "@/components/PhotoFill";
import PlaceCard from "@/components/PlaceCard";
import SectionHeader from "@/components/SectionHeader";
import { categoryPhoto, EXPERIENCE_CATEGORIES } from "@/lib/experience";
import { getCategoryCounts, getPlaces } from "@/lib/places";
import CategoryNav from "./CategoryNav";

export const metadata: Metadata = {
  title: "체험·여행정보",
  description: "관광지, 레저, 농장 체험, 원데이클래스까지 전국의 체험·여행 정보를 카테고리별로 찾아보세요.",
};

export default async function ExperiencePage() {
  const [counts, sights] = await Promise.all([getCategoryCounts(), getPlaces("sight", "", 1)]);

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden bg-ink text-white">
        <PhotoFill photo="cat-sight" priority overlay="bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="relative mx-auto max-w-6xl px-4 py-10 md:py-14">
          <p className="text-sm font-semibold text-white/80">어디로 떠나볼까요?</p>
          <h1 className="mt-1 text-3xl font-extrabold md:text-4xl">체험·여행정보</h1>
          <p className="mt-2 text-sm text-white/85 md:text-base">관심 있는 테마를 골라 전국의 여행지를 둘러보세요.</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-6">
        <CategoryNav />
      </div>

      <section className="mx-auto max-w-6xl px-4 pb-6">
        <h2 className="sr-only">카테고리</h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {EXPERIENCE_CATEGORIES.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/experience/${c.slug}`}
                className="flex h-full items-center gap-3 rounded-2xl border border-line bg-surface p-4 transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md"
              >
                <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-soft">
                  {categoryPhoto(c.slug) && <PhotoFill photo={categoryPhoto(c.slug)!} sizes="56px" overlay="" />}
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-ink">{c.label}</span>
                  <span className="block truncate text-xs text-muted">{c.desc}</span>
                  {counts[c.slug] !== undefined && (
                    <span className="mt-0.5 block text-xs font-semibold text-brand">{counts[c.slug].toLocaleString()}곳</span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {sights && sights.items.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-10">
          <SectionHeader title="새로 업데이트된 관광지" sub="한국관광공사 제공 · 최근 정보가 바뀐 순" href="/experience/sight" />
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {sights.items.slice(0, 8).map((p) => (
              <li key={p.id}><PlaceCard p={p} /></li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
