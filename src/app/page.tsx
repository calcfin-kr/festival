import Link from "next/link";
import Carousel from "@/components/Carousel";
import FestivalCard from "@/components/FestivalCard";
import HeroSlider from "@/components/HeroSlider";
import NearbyFestivals from "@/components/NearbyFestivals";
import SectionHeader from "@/components/SectionHeader";
import { GUIDES } from "@/data/guides";
import { categories } from "@/data/home";
import { AREAS } from "@/lib/regions";
import PhotoFill from "@/components/PhotoFill";
import RegionFestivalStatus from "@/components/RegionFestivalStatus";
import { categoryHref, categoryPhoto } from "@/lib/experience";
import { FESTIVAL_THEMES, LOCAL_TRIPS, MBTI_TRIPS } from "@/lib/themes";
import { getFestivals } from "@/lib/tourapi";

const Divider = () => <hr className="mx-auto max-w-6xl border-line" />;

export default async function Home() {
  const feed = await getFestivals();
  // feed.items는 "시작 전(가까운 순) → 진행 중(곧 끝나는 순)"으로 정렬되어 있음
  const startingSoon = feed.items.filter((f) => f.start > feed.today);
  const upcoming = (startingSoon.length >= 4 ? startingSoon : feed.items).slice(0, 12);

  return (
    <main className="flex-1">
      {feed.source === "mock" && process.env.NODE_ENV !== "production" && (
        <p className="bg-amber-100 px-4 py-2 text-center text-xs text-amber-900">
          개발 모드 안내: TourAPI 데이터를 불러오지 못해 임시 데이터를 보여주고 있어요 ({feed.error})
        </p>
      )}
      <HeroSlider />

      {/* 카테고리 */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="mb-6 text-center text-lg font-bold text-ink md:text-xl">
          일상의 작은 행복, 어디로 떠나볼까요?
        </h2>
        <ul className="grid grid-cols-4 gap-y-6 sm:grid-cols-7">
          {categories.map((c) => {
            const photo = categoryPhoto(c.slug);
            return (
            <li key={c.slug}>
              <Link href={categoryHref(c.slug)} className="group flex flex-col items-center gap-2">
                <span className="relative grid h-16 w-16 place-items-center overflow-hidden rounded-full bg-soft ring-2 ring-transparent transition group-hover:-translate-y-1 group-hover:ring-brand md:h-[72px] md:w-[72px]">
                  {photo ? (
                    <PhotoFill photo={photo} sizes="72px" overlay="" zoomOnHover />
                  ) : (
                    <svg aria-hidden width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></svg>
                  )}
                </span>
                <span className="text-xs font-medium text-ink md:text-sm">{c.label}</span>
              </Link>
            </li>
            );
          })}
        </ul>
      </section>

      <Divider />

      {/* 핫이슈 */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <SectionHeader title="지금 뜨는 축제·행사" href="/theme" />
        <div className="grid gap-4 sm:grid-cols-2">
          {FESTIVAL_THEMES.map((t) => (
            <Link
              key={t.slug}
              href={`/theme/${t.slug}`}
              className="group relative flex h-36 items-center overflow-hidden rounded-2xl bg-ink px-6 text-white transition hover:shadow-xl md:h-44"
            >
              <PhotoFill photo={t.photo} sizes="(min-width: 640px) 50vw, 100vw" zoomOnHover />
              <div className="relative">
                <p className="text-2xl font-extrabold drop-shadow md:text-3xl">{t.title}</p>
                <p className="mt-1 text-sm text-white/85">{t.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <NearbyFestivals festivals={feed.items} today={feed.today} />

      {/* 중간 배너 */}
      <section className="mx-auto max-w-6xl px-4">
        <Link
          href="/festival"
          className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-ink px-6 py-8 text-white md:flex-row md:items-center"
        >
          <div>
            <p className="text-sm text-white/70">{feed.month}월 축제 캘린더</p>
            <p className="mt-1 text-2xl font-extrabold">지금 진행 중이거나 곧 열리는 축제 {feed.items.length}건</p>
          </div>
          <span className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold">일정 전체 보기 →</span>
        </Link>
      </section>

      {/* 지역별 축제 현황 */}
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <SectionHeader title="지역별 축제 현황" sub="진행 중이거나 곧 열리는 축제를 시·도별로 모았어요" href="/festival" />
        <RegionFestivalStatus items={feed.items} today={feed.today} />
      </section>

      {/* 권역별 */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <SectionHeader title="권역별 추천 관광지" sub="지역을 골라 대표 여행지를 둘러보세요" href="/experience/sight" />
        {/* 모바일·태블릿: 가로 스크롤 / 데스크톱: 양 끝을 제목 줄에 맞춰 고르게 배치 */}
        <div
          aria-label="권역 목록"
          className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 lg:mx-0 lg:justify-between lg:overflow-visible lg:px-0"
        >
          {AREAS.map((r) => (
            <Link key={r.slug} href={`/experience/area/${r.slug}`} className="group flex shrink-0 snap-start flex-col items-center gap-2">
              <span className="relative h-28 w-28 overflow-hidden rounded-full bg-soft ring-4 ring-transparent transition group-hover:ring-brand/40 md:h-36 md:w-36">
                <PhotoFill photo={r.photo} sizes="144px" overlay="" zoomOnHover />
              </span>
              <span className="text-sm font-bold text-ink">{r.name}</span>
              <span className="-mt-2 text-xs text-muted">{r.en}</span>
            </Link>
          ))}
        </div>
      </section>

      <Divider />

      {/* 축제 목록 */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <SectionHeader title="곧 시작하는 축제" sub="개막이 가까운 순서로 모았어요 · 한국관광공사 제공" href="/festival" />
        <Carousel label="곧 시작하는 축제 목록">
          {upcoming.map((f) => <FestivalCard key={f.id} f={f} />)}
        </Carousel>
      </section>

      {/* 로컬 여행 */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <SectionHeader title="힐링 출장, 로컬 여행" href="/theme/local" />
        <Carousel label="로컬 여행 목록">
          {LOCAL_TRIPS.map((t) => (
            <Link
              key={t.city}
              href={`/theme/local?city=${encodeURIComponent(t.city)}`}
              className="group relative flex aspect-square w-[200px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl bg-ink p-4 text-white md:w-[250px]"
            >
              <PhotoFill photo={t.photo} sizes="250px" overlay="bg-gradient-to-t from-black/75 via-black/20 to-transparent" zoomOnHover />
              <p className="relative text-2xl font-extrabold">{t.city}</p>
              <p className="relative text-sm text-white/85">{t.copy}</p>
            </Link>
          ))}
        </Carousel>
      </section>

      {/* MBTI */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <SectionHeader title="MBTI 유형별 맞춤 여행" sub="나와 꼭 맞는 여행 스타일을 찾아보세요" href="/theme/mbti" />
        <Carousel label="MBTI 여행 목록">
          {MBTI_TRIPS.map((m) => (
            <Link
              key={m.type}
              href={`/theme/mbti/${m.type.toLowerCase()}`}
              className="group relative flex aspect-square w-[180px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-2xl bg-ink p-4 text-white transition hover:-translate-y-1 md:w-[220px]"
            >
              <PhotoFill photo={m.photo} sizes="220px" overlay="bg-gradient-to-t from-black/80 via-black/30 to-black/10" zoomOnHover />
              <span className="relative text-3xl font-black tracking-wider md:text-4xl">{m.type}</span>
              <span className="relative mt-1 line-clamp-1 text-sm font-semibold">{m.title}</span>
              <span className="relative mt-1 text-xs text-white/80">{m.tags.map((t) => `#${t}`).join(" ")}</span>
            </Link>
          ))}
        </Carousel>
      </section>

      <Divider />

      {/* 여행 가이드 (직접 쓴 글) */}
      <section className="mx-auto max-w-6xl px-4 py-10">
        <SectionHeader title="축제 여행 가이드" sub="축제를 더 즐겁게 다녀오는 방법을 정리했어요" href="/guide" />
        <ul className="grid gap-3 sm:grid-cols-3">
          {GUIDES.slice(0, 3).map((g) => (
            <li key={g.slug}>
              <Link href={`/guide/${g.slug}`} className="flex h-full gap-3 rounded-2xl border border-line p-4 transition hover:-translate-y-1 hover:shadow-md">
                <span aria-hidden className="text-2xl">{g.emoji}</span>
                <span>
                  <span className="block font-bold text-ink">{g.title}</span>
                  <span className="mt-1 block text-sm text-muted line-clamp-2">{g.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
