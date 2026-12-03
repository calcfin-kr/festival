import type { Metadata } from "next";
import Link from "next/link";
import PhotoFill from "@/components/PhotoFill";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import FestivalCard from "@/components/FestivalCard";
import type { Festival } from "@/data/home";
import { FESTIVAL_THEMES, festivalsForTheme, findFestivalTheme } from "@/lib/themes";
import { getFestivals } from "@/lib/tourapi";

export function generateStaticParams() {
  return FESTIVAL_THEMES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps<"/theme/[slug]">): Promise<Metadata> {
  "use cache";
  const { slug } = await params;
  const t = findFestivalTheme(slug);
  return t ? { title: `${t.title} · 기획테마`, description: t.desc } : { title: "기획테마" };
}

export default function FestivalThemePage({ params }: PageProps<"/theme/[slug]">) {
  return (
    <main className="flex-1">
      <Suspense fallback={<GridSkeleton />}>
        <ThemeView params={params} />
      </Suspense>
    </main>
  );
}

async function ThemeView({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const theme = findFestivalTheme(slug);
  if (!theme) notFound();

  const feed = await getFestivals();
  const list = festivalsForTheme(theme, feed.items);
  const ongoing = list.filter((f) => f.start <= feed.today);
  const upcoming = list.filter((f) => f.start > feed.today);

  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <PhotoFill photo={theme.photo} priority overlay="bg-gradient-to-r from-black/75 via-black/45 to-black/10" />
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 md:py-14">
          <nav aria-label="현재 위치" className="text-xs text-white/75">
            <Link href="/" className="hover:text-white">홈</Link>
            <span className="mx-1.5">›</span>
            <Link href="/theme" className="hover:text-white">기획테마</Link>
          </nav>
          <h1 className="mt-2 text-3xl font-extrabold md:text-4xl">{theme.title}</h1>
          <p className="mt-2 max-w-[75%] text-sm text-white/85 md:text-base">{theme.desc}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-6">
        <nav aria-label="다른 테마" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {FESTIVAL_THEMES.map((t) => (
            <Link
              key={t.slug}
              href={`/theme/${t.slug}`}
              aria-current={t.slug === slug ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${t.slug === slug ? "bg-ink text-surface" : "bg-soft text-ink hover:bg-line"}`}
            >
              {t.title}
            </Link>
          ))}
        </nav>

        {list.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-soft py-16 text-center">
            <p className="text-3xl">🗓️</p>
            <p className="mt-3 text-sm text-muted">지금은 이 테마에 맞는 축제가 없어요. 다른 테마도 둘러보세요.</p>
            <Link href="/festival" className="mt-5 inline-block rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white">전체 축제 보기</Link>
          </div>
        ) : (
          <>
            <FestivalGrid title="진행 중" items={ongoing} />
            <FestivalGrid title="곧 열려요" items={upcoming} />
          </>
        )}

        <p className="mt-10 text-xs text-muted">축제 정보 출처: 한국관광공사 TourAPI · 축제 이름을 기준으로 테마를 분류했어요. 일정은 바뀔 수 있으니 방문 전 확인하세요.</p>
      </div>
    </>
  );
}

function FestivalGrid({ title, items }: { title: string; items: Festival[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-8">
      <h2 className="mb-4 text-lg font-bold text-ink md:text-xl">
        {title} <span className="text-brand">{items.length}</span>
      </h2>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {items.map((f) => (
          <li key={f.id}><FestivalCard f={f} layout="grid" /></li>
        ))}
      </ul>
    </section>
  );
}

function GridSkeleton() {
  return (
    <div aria-busy="true" aria-label="테마 불러오는 중">
      <div className="h-40 animate-pulse bg-soft" />
      <div className="mx-auto mt-6 grid max-w-6xl grid-cols-2 gap-4 px-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => <div key={i} className="aspect-[4/5] animate-pulse rounded-2xl bg-soft" />)}
      </div>
    </div>
  );
}
