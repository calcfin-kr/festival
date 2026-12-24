import type { Metadata } from "next";
import Link from "next/link";
import PhotoFill from "@/components/PhotoFill";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Carousel from "@/components/Carousel";
import FestivalCard from "@/components/FestivalCard";
import PlaceCard from "@/components/PlaceCard";
import SectionHeader from "@/components/SectionHeader";
import { categoryHref, findCategory } from "@/lib/experience";
import { getPlaces } from "@/lib/places";
import { NOINDEX } from "@/lib/seo";
import { findMbti, MBTI_TRIPS } from "@/lib/themes";
import { getFestivals } from "@/lib/tourapi";
import MbtiGrid from "../../MbtiGrid";

export function generateStaticParams() {
  return MBTI_TRIPS.map((m) => ({ type: m.type.toLowerCase() }));
}

export async function generateMetadata({ params }: PageProps<"/theme/mbti/[type]">): Promise<Metadata> {
  "use cache";
  const { type } = await params;
  const m = findMbti(type);
  return m ? { title: `${m.type} 맞춤 여행 · ${m.title}`, description: m.desc, robots: NOINDEX } : { title: "MBTI 맞춤 여행", robots: NOINDEX };
}

export default function MbtiTypePage({ params }: PageProps<"/theme/mbti/[type]">) {
  return (
    <main className="flex-1">
      <Suspense fallback={<div className="h-64 animate-pulse bg-soft" aria-busy="true" aria-label="불러오는 중" />}>
        <MbtiView params={params} />
      </Suspense>
    </main>
  );
}

async function MbtiView({ params }: { params: Promise<{ type: string }> }) {
  const { type } = await params;
  const m = findMbti(type);
  if (!m) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <PhotoFill photo={m.photo} priority overlay="bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="relative mx-auto max-w-6xl px-4 py-10 md:py-14">
          <nav aria-label="현재 위치" className="text-xs text-white/80">
            <Link href="/" className="hover:underline">홈</Link>
            <span className="mx-1.5">›</span>
            <Link href="/theme" className="hover:underline">기획테마</Link>
            <span className="mx-1.5">›</span>
            <Link href="/theme/mbti" className="hover:underline">MBTI 여행</Link>
          </nav>
          <p className="mt-3 text-4xl font-black tracking-widest md:text-5xl">{m.type}</p>
          <h1 className="mt-2 text-2xl font-extrabold md:text-3xl">{m.title}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">{m.desc}</p>
          <p className="mt-3 flex flex-wrap gap-2">
            {m.tags.map((t) => (
              <span key={t} className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur">#{t}</span>
            ))}
          </p>
        </div>
      </section>

      {m.festival && <FestivalPicks />}
      {m.picks.map((slug) => (
        <CategoryPicks key={slug} slug={slug} />
      ))}

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="mb-4 text-lg font-bold text-ink md:text-xl">다른 유형도 둘러보기</h2>
        <MbtiGrid active={m.type} />
        <p className="mt-6 text-xs text-muted">MBTI 유형별 추천은 재미로 보는 참고용이에요. 여행 정보 출처: 한국관광공사 TourAPI.</p>
      </section>
    </>
  );
}

async function FestivalPicks() {
  const feed = await getFestivals();
  const list = feed.items.slice(0, 12);
  if (!list.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 pt-10">
      <SectionHeader title="🎉 지금 가기 좋은 축제" sub="곧 열리거나 진행 중인 축제" href="/festival" />
      <Carousel label="추천 축제 목록">
        {list.map((f) => <FestivalCard key={f.id} f={f} />)}
      </Carousel>
    </section>
  );
}

async function CategoryPicks({ slug }: { slug: string }) {
  const cat = findCategory(slug);
  const data = cat ? await getPlaces(slug, "", 1).catch(() => null) : null;
  if (!cat || !data?.items.length) return null;
  return (
    <section className="mx-auto max-w-6xl px-4 pt-10">
      <SectionHeader title={`${cat.emoji} 추천 ${cat.label}`} sub={cat.desc} href={categoryHref(slug)} />
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {data.items.slice(0, 8).map((p) => (
          <li key={p.id}><PlaceCard p={p} /></li>
        ))}
      </ul>
    </section>
  );
}
