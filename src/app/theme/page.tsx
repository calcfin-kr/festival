import type { Metadata } from "next";
import Link from "next/link";
import PhotoFill from "@/components/PhotoFill";
import SectionHeader from "@/components/SectionHeader";
import { FESTIVAL_THEMES, festivalsForTheme, LOCAL_TRIPS } from "@/lib/themes";
import { getFestivals } from "@/lib/tourapi";
import MbtiGrid from "./MbtiGrid";

export const metadata: Metadata = {
  title: "기획테마",
  description: "계절 축제 테마, 도시별 로컬 여행, MBTI 맞춤 여행까지 테마로 골라 보는 여행 정보.",
};

export default async function ThemePage() {
  const feed = await getFestivals();

  return (
    <main className="flex-1">
      <section className="relative overflow-hidden bg-ink text-white">
        <PhotoFill photo="theme-night" priority overlay="bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="relative mx-auto max-w-6xl px-4 py-10 md:py-14">
          <p className="text-sm font-semibold text-white/80">테마로 고르는 여행</p>
          <h1 className="mt-1 text-3xl font-extrabold md:text-4xl">기획테마</h1>
          <p className="mt-2 text-sm text-white/85 md:text-base">지금 계절에 어울리는 축제와 나에게 맞는 여행지를 모았어요.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <SectionHeader title="지금 뜨는 축제·행사" sub="진행 중이거나 곧 열리는 축제를 테마별로 모았어요" />
        <div className="grid gap-4 sm:grid-cols-2">
          {FESTIVAL_THEMES.map((t) => {
            const n = festivalsForTheme(t, feed.items).length;
            return (
              <Link
                key={t.slug}
                href={`/theme/${t.slug}`}
                className="group relative flex h-36 items-center overflow-hidden rounded-2xl bg-ink px-6 text-white transition hover:shadow-xl md:h-44"
              >
                <PhotoFill photo={t.photo} sizes="(min-width: 640px) 50vw, 100vw" zoomOnHover />
                <div className="relative max-w-[80%]">
                  <p className="text-2xl font-extrabold md:text-3xl">{t.title}</p>
                  <p className="mt-1 text-sm text-white/80">{t.sub}</p>
                  {n > 0 && <p className="mt-2 inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-bold">축제 {n}건</p>}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <SectionHeader title="힐링 출장, 로컬 여행" sub="도시별 볼거리·먹거리·머물 곳을 한 번에" href="/theme/local" />
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {LOCAL_TRIPS.map((t) => (
            <li key={t.city}>
              <Link
                href={`/theme/local?city=${encodeURIComponent(t.city)}`}
                className="group relative flex aspect-square flex-col justify-end overflow-hidden rounded-2xl bg-ink p-4 text-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                <PhotoFill photo={t.photo} sizes="(min-width: 1024px) 230px, 50vw" overlay="bg-gradient-to-t from-black/75 via-black/20 to-transparent" zoomOnHover />
                <p className="relative text-2xl font-extrabold">{t.city}</p>
                <p className="relative text-sm text-white/85">{t.copy}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <SectionHeader title="MBTI 유형별 맞춤 여행" sub="나와 꼭 맞는 여행 스타일을 찾아보세요" href="/theme/mbti" />
        <MbtiGrid />
      </section>
    </main>
  );
}
