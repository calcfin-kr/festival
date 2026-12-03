import type { Metadata } from "next";
import { Suspense } from "react";
import PhotoFill from "@/components/PhotoFill";
import FestivalResults from "./FestivalResults";

export const metadata: Metadata = {
  title: "지역별 축제",
  description: "지역과 월을 골라 전국에서 열리는 축제·행사 일정을 확인하세요.",
};

export default function FestivalPage({ searchParams }: PageProps<"/festival">) {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden bg-ink text-white">
        <PhotoFill photo="hero-night" priority overlay="bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="relative mx-auto max-w-6xl px-4 py-10 md:py-14">
          <p className="text-sm font-semibold text-white/80">전국 축제 일정</p>
          <h1 className="mt-1 text-3xl font-extrabold md:text-4xl">지역별 축제 현황</h1>
          <p className="mt-2 text-sm text-white/85 md:text-base">지역과 월을 골라 가까운 축제를 찾아보세요.</p>
        </div>
      </section>

      {/* 필터 값(searchParams)은 요청마다 달라지므로 Suspense 안에서 읽음 */}
      <Suspense fallback={<ResultsSkeleton />}>
        <FestivalResults searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

function ResultsSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8" aria-busy="true" aria-label="축제 목록 불러오는 중">
      <div className="mb-6 h-10 w-full max-w-xl animate-pulse rounded-full bg-soft" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border border-line">
            <div className="aspect-[4/3] animate-pulse bg-soft" />
            <div className="space-y-2 p-4">
              <div className="h-4 w-3/4 animate-pulse rounded bg-soft" />
              <div className="h-3 w-1/2 animate-pulse rounded bg-soft" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
