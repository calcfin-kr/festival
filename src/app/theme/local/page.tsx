import type { Metadata } from "next";
import Link from "next/link";
import PhotoFill from "@/components/PhotoFill";
import { Suspense } from "react";
import Carousel from "@/components/Carousel";
import FestivalCard from "@/components/FestivalCard";
import PlaceCard from "@/components/PlaceCard";
import SectionHeader from "@/components/SectionHeader";
import { getLocalSpots } from "@/lib/places";
import { findLocalTrip, LOCAL_SECTIONS, LOCAL_TRIPS, type LocalTrip } from "@/lib/themes";
import { getFestivals } from "@/lib/tourapi";

export const metadata: Metadata = {
  title: "로컬 여행 · 기획테마",
  description: "서울, 부산, 강원, 제주, 전주의 볼거리·먹거리·머물 곳과 지금 열리는 축제를 한 번에 확인하세요.",
};

/** 섹션별 "더보기" — 체험·여행정보 카테고리가 있는 경우만 */
const MORE: Partial<Record<(typeof LOCAL_SECTIONS)[number]["key"], string>> = { see: "sight", culture: "culture", stay: "stay" };

export default function LocalTripPage({ searchParams }: PageProps<"/theme/local">) {
  return (
    <main className="flex-1">
      <Suspense fallback={<LocalSkeleton />}>
        <LocalView searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function LocalView({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const raw = Array.isArray(sp.city) ? sp.city[0] : sp.city;
  const trip = (raw && findLocalTrip(raw)) || LOCAL_TRIPS[0];

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <PhotoFill photo={trip.photo} priority overlay="bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 md:py-14">
          <nav aria-label="현재 위치" className="text-xs text-white/75">
            <Link href="/" className="hover:text-white">홈</Link>
            <span className="mx-1.5">›</span>
            <Link href="/theme" className="hover:text-white">기획테마</Link>
            <span className="mx-1.5">›</span>
            <span>로컬 여행</span>
          </nav>
          <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">{trip.city} 로컬 여행</h1>
          <p className="mt-2 max-w-[75%] text-sm text-white/85 md:text-base">{trip.desc}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-6">
        <nav aria-label="도시 선택" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {LOCAL_TRIPS.map((t) => (
            <Link
              key={t.city}
              href={`/theme/local?city=${encodeURIComponent(t.city)}`}
              aria-current={t.city === trip.city ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${t.city === trip.city ? "bg-ink text-surface" : "bg-soft text-ink hover:bg-line"}`}
            >
              {t.city}
            </Link>
          ))}
        </nav>
      </div>

      <LocalFestivals trip={trip} />

      {LOCAL_SECTIONS.map((s) => (
        <SpotSection key={s.key} trip={trip} section={s} />
      ))}

      <p className="mx-auto max-w-6xl px-4 pb-10 text-xs text-muted">여행 정보 출처: 한국관광공사 TourAPI · 대표 사진이 있는 곳만 보여드려요.</p>
    </>
  );
}

async function LocalFestivals({ trip }: { trip: LocalTrip }) {
  const feed = await getFestivals();
  const list = feed.items.filter((f) => f.region === trip.region && (!trip.match || f.place.includes(trip.match))).slice(0, 12);
  if (!list.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <SectionHeader title={`${trip.city}에서 열리는 축제`} href={`/festival?region=${encodeURIComponent(trip.region)}`} />
      <Carousel label={`${trip.city} 축제 목록`}>
        {list.map((f) => <FestivalCard key={f.id} f={f} />)}
      </Carousel>
    </section>
  );
}

async function SpotSection({ trip, section }: { trip: LocalTrip; section: (typeof LOCAL_SECTIONS)[number] }) {
  const { items, total } = await getLocalSpots(trip.region, trip.signgu, section.contentTypeId);
  if (!items.length) return null;
  const more = MORE[section.key];
  // 시·군 단위 여행(전주 등)은 시·도 목록과 범위가 달라 "더보기"를 숨김
  const href = more && !trip.signgu ? `/experience/${more}?region=${encodeURIComponent(trip.region)}` : undefined;
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <SectionHeader title={section.title} sub={`${trip.city} ${total.toLocaleString()}곳 중 최근 정보가 바뀐 순`} href={href} />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {items.map((p) => (
          <li key={p.id}><PlaceCard p={p} /></li>
        ))}
      </ul>
    </section>
  );
}

function LocalSkeleton() {
  return (
    <div aria-busy="true" aria-label="로컬 여행 불러오는 중">
      <div className="h-40 animate-pulse bg-soft" />
      <div className="mx-auto mt-6 grid max-w-6xl grid-cols-2 gap-4 px-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-soft" />)}
      </div>
    </div>
  );
}
