import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Carousel from "@/components/Carousel";
import FestivalCard from "@/components/FestivalCard";
import Gallery from "@/components/Gallery";
import SectionHeader from "@/components/SectionHeader";
import ShareButton from "@/components/ShareButton";
import { getPlaceDetail } from "@/lib/places";
import { NOINDEX } from "@/lib/seo";
import { getFestivalsSafe } from "@/lib/tourapi";

export async function generateMetadata({ params }: PageProps<"/place/[id]">): Promise<Metadata> {
  "use cache";
  const { id } = await params;
  const p = await getPlaceDetail(id).catch(() => null);
  if (!p) return { title: "여행 정보", robots: NOINDEX };
  const description = (p.overview ?? `${p.place}의 ${p.typeLabel}`).replace(/\s+/g, " ").slice(0, 120);
  return { title: p.title, description, robots: NOINDEX, openGraph: { title: p.title, description, images: p.images[0] ? [p.images[0].url] : undefined } };
}

export default function PlacePage({ params }: PageProps<"/place/[id]">) {
  return (
    <main className="flex-1">
      <Suspense fallback={<DetailSkeleton />}>
        <PlaceDetailView params={params} />
      </Suspense>
    </main>
  );
}

async function PlaceDetailView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [p, feed] = await Promise.all([getPlaceDetail(id), getFestivalsSafe()]);
  if (!p) notFound();

  const nearbyFestivals = feed.items.filter((f) => f.region === p.region).slice(0, 10);
  const hasMap = p.lat && p.lng;
  const mapName = encodeURIComponent(p.title);
  const telHref = (t: string) => `tel:${t.replace(/[^\d+]/g, "")}`;

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-6 md:py-8">
        <nav aria-label="현재 위치" className="text-xs text-muted">
          <Link href="/" className="hover:text-ink">홈</Link>
          <span className="mx-1.5">›</span>
          <Link href="/experience" className="hover:text-ink">체험·여행정보</Link>
          <span className="mx-1.5">›</span>
          <span>{p.region}</span>
        </nav>

        <header className="mt-3">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-soft px-2 py-0.5 text-xs font-bold text-ink">{p.typeLabel}</span>
            <span className="text-sm text-muted">{p.place}</span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold leading-snug text-ink md:text-3xl">{p.title}</h1>
        </header>

        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <Gallery images={p.images} title={p.title} fallback={p.gradient} />

          <aside className="flex flex-col gap-4">
            <dl className="divide-y divide-line rounded-2xl border border-line">
              {p.address && <Row label="주소">{p.address}</Row>}
              {p.info.map((x) => <Row key={x.label} label={x.label}>{x.value}</Row>)}
              {p.tel && !p.info.some((x) => x.label === "문의") && (
                <Row label="전화"><a href={telHref(p.tel)} className="text-brand hover:underline">{p.tel}</a></Row>
              )}
            </dl>

            <div className="grid grid-cols-2 gap-2">
              {p.homepage && (
                <a href={p.homepage} target="_blank" rel="noopener noreferrer" className="col-span-2 rounded-xl bg-brand px-4 py-3 text-center text-sm font-bold text-white hover:bg-brand-dark">
                  홈페이지 ↗
                </a>
              )}
              {hasMap && (
                <>
                  <a href={`https://map.kakao.com/link/map/${mapName},${p.lat},${p.lng}`} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line px-4 py-3 text-center text-sm font-semibold text-ink hover:bg-soft">🗺️ 지도 보기</a>
                  <a href={`https://map.kakao.com/link/to/${mapName},${p.lat},${p.lng}`} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line px-4 py-3 text-center text-sm font-semibold text-ink hover:bg-soft">🚗 길찾기</a>
                </>
              )}
              <div className="col-span-2"><ShareButton title={p.title} /></div>
            </div>
          </aside>
        </div>

        {p.overview && (
          <section className="mt-10 max-w-3xl">
            <h2 className="mb-3 text-lg font-bold text-ink md:text-xl">소개</h2>
            <p className="whitespace-pre-line break-words leading-relaxed text-ink/90">{p.overview}</p>
          </section>
        )}
        <p className="mt-8 max-w-3xl rounded-xl bg-soft px-4 py-3 text-xs leading-relaxed text-muted">
          여행 정보 출처: 한국관광공사 TourAPI. 운영 시간·요금은 바뀔 수 있으니 방문 전 확인하세요.
        </p>
      </div>

      {nearbyFestivals.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-10">
          <SectionHeader title={`${p.region}에서 열리는 축제`} href={`/festival?region=${encodeURIComponent(p.region)}`} />
          <Carousel label={`${p.region} 축제 목록`}>
            {nearbyFestivals.map((f) => <FestivalCard key={f.id} f={f} />)}
          </Carousel>
        </section>
      )}
    </>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[88px_1fr] gap-3 px-4 py-3 text-sm">
      <dt className="font-semibold text-muted">{label}</dt>
      <dd className="whitespace-pre-line break-words text-ink">{children}</dd>
    </div>
  );
}

function DetailSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8" aria-busy="true" aria-label="여행 정보 불러오는 중">
      <div className="h-4 w-48 animate-pulse rounded bg-soft" />
      <div className="mt-4 h-9 w-2/3 animate-pulse rounded bg-soft" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="aspect-[4/3] animate-pulse rounded-2xl bg-soft" />
        <div className="space-y-3">{Array.from({ length: 6 }, (_, i) => <div key={i} className="h-10 animate-pulse rounded-lg bg-soft" />)}</div>
      </div>
    </div>
  );
}
