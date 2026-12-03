import type { Metadata } from "next";
import Link from "next/link";
import PhotoFill from "@/components/PhotoFill";
import { MBTI_TRIPS } from "@/lib/themes";
import MbtiGrid from "../MbtiGrid";

export const metadata: Metadata = {
  title: "MBTI 유형별 맞춤 여행 · 기획테마",
  description: "16가지 MBTI 유형별로 어울리는 여행 스타일과 추천 여행지를 찾아보세요.",
};

export default function MbtiIndexPage() {
  return (
    <main className="flex-1">
      <section className="relative overflow-hidden bg-ink text-white">
        <PhotoFill photo="cat-walk" priority overlay="bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="relative mx-auto max-w-6xl px-4 py-10 md:py-14">
          <nav aria-label="현재 위치" className="text-xs text-white/80">
            <Link href="/" className="hover:text-white">홈</Link>
            <span className="mx-1.5">›</span>
            <Link href="/theme" className="hover:text-white">기획테마</Link>
          </nav>
          <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">MBTI 유형별 맞춤 여행</h1>
          <p className="mt-2 text-sm text-white/90 md:text-base">내 유형을 골라 어울리는 여행 스타일과 추천 여행지를 확인해 보세요.</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <MbtiGrid />

        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {MBTI_TRIPS.map((m) => (
            <li key={m.type}>
              <Link
                href={`/theme/mbti/${m.type.toLowerCase()}`}
                className="group flex h-full gap-4 rounded-2xl border border-line bg-surface p-4 transition hover:-translate-y-0.5 hover:border-brand hover:shadow-md"
              >
                <span className="relative grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-ink text-sm font-black tracking-wider text-white">
                  <PhotoFill photo={m.photo} sizes="64px" overlay="bg-black/40" />
                  <span className="relative">{m.type}</span>
                </span>
                <span className="min-w-0">
                  <span className="block font-bold text-ink">{m.title}</span>
                  <span className="mt-1 line-clamp-2 block text-sm text-muted">{m.desc}</span>
                  <span className="mt-1 block text-xs font-semibold text-brand">{m.tags.map((t) => `#${t}`).join(" ")}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-xs text-muted">MBTI 유형별 추천은 재미로 보는 참고용이에요. 여행 정보 출처: 한국관광공사 TourAPI.</p>
      </div>
    </main>
  );
}
