import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import Carousel from "@/components/Carousel";
import FestivalCard from "@/components/FestivalCard";
import SectionHeader from "@/components/SectionHeader";
import StatusBadge from "@/components/StatusBadge";
import { findFestivalNote, fixFestivalText } from "@/data/festivalNotes";
import { getFestivalDetail, getFestivalsSafe } from "@/lib/tourapi";
import Gallery from "@/components/Gallery";
import ShareButton from "@/components/ShareButton";
import FestivalNoteBox from "./FestivalNoteBox";

const fmt = (d: string) => d.replaceAll("-", ".");
const telHref = (t: string) => `tel:${t.replace(/[^\d+]/g, "")}`;

export default async function FestivalDetailView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [f, feed] = await Promise.all([getFestivalDetail(id), getFestivalsSafe()]);
  if (!f) notFound();

  const related = feed.items.filter((x) => x.region === f.region && x.id !== f.id).slice(0, 10);
  const hasMap = f.lat && f.lng;
  const mapName = encodeURIComponent(f.eventPlace || f.title);
  const note = findFestivalNote(id);
  const contact = f.tel || f.sponsorTel;

  return (
    <>
      <div className="mx-auto max-w-6xl px-4 py-6 md:py-8">
        {/* 경로 */}
        <nav aria-label="현재 위치" className="text-xs text-muted">
          <Link href="/" className="hover:text-ink">홈</Link>
          <span className="mx-1.5">›</span>
          <Link href="/festival" className="hover:text-ink">지역별 축제</Link>
          <span className="mx-1.5">›</span>
          <Link href={`/festival?region=${encodeURIComponent(f.region)}`} className="hover:text-ink">{f.region}</Link>
        </nav>

        {/* 제목 */}
        <header className="mt-3">
          <div className="flex items-center gap-2">
            <StatusBadge start={f.start} end={f.end} />
            <span className="text-sm text-muted">{f.place}</span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold leading-snug text-ink md:text-3xl">{f.title}</h1>
          {f.start && <p className="mt-2 text-sm font-semibold text-brand md:text-base">📅 {fmt(f.start)} ~ {fmt(f.end)}</p>}
        </header>

        {/* minmax(0, …): 썸네일 줄의 가로 길이 때문에 칸이 넓어지지 않도록 */}
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <Gallery images={f.images} title={f.title} fallback={f.gradient} />

          {/* 핵심 정보 */}
          <aside className="flex flex-col gap-4">
            <dl className="divide-y divide-line rounded-2xl border border-line">
              <Info label="기간">{f.start ? `${fmt(f.start)} ~ ${fmt(f.end)}` : undefined}</Info>
              <Info label="시간">{f.playtime}</Info>
              <Info label="장소">{f.eventPlace}</Info>
              <Info label="주소">{f.address || undefined}</Info>
              <Info label="요금">{f.fee}</Info>
              <Info label="할인">{f.discount}</Info>
              <Info label="연령">{f.ageLimit}</Info>
              <Info label="소요시간">{f.spendTime}</Info>
              <Info label="예매처">{f.bookingPlace}</Info>
              <Info label="주최">{f.sponsor}</Info>
              <Info label="문의">
                {contact ? <a href={telHref(contact)} className="text-brand underline-offset-2 hover:underline">{contact}</a> : undefined}
              </Info>
            </dl>

            <div className="grid grid-cols-2 gap-2">
              {f.homepage && (
                <a href={f.homepage} target="_blank" rel="noopener noreferrer" className="col-span-2 rounded-xl bg-brand px-4 py-3 text-center text-sm font-bold text-white hover:bg-brand-dark">
                  공식 홈페이지 ↗
                </a>
              )}
              {hasMap && (
                <>
                  <a href={`https://map.kakao.com/link/map/${mapName},${f.lat},${f.lng}`} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line px-4 py-3 text-center text-sm font-semibold text-ink hover:bg-soft">
                    🗺️ 지도 보기
                  </a>
                  <a href={`https://map.kakao.com/link/to/${mapName},${f.lat},${f.lng}`} target="_blank" rel="noopener noreferrer" className="rounded-xl border border-line px-4 py-3 text-center text-sm font-semibold text-ink hover:bg-soft">
                    🚗 길찾기
                  </a>
                </>
              )}
              <div className={hasMap ? "col-span-2" : ""}>
                <ShareButton title={f.title} />
              </div>
            </div>
          </aside>
        </div>

        {/* 본문 */}
        <div className="mt-10 max-w-3xl space-y-10">
          {note && <FestivalNoteBox note={note} />}
          <TextBlock title="행사 소개" text={fixFestivalText(id, f.overview)} />
          <TextBlock title="행사 내용" text={fixFestivalText(id, f.program)} />
          <TextBlock title="부대 행사" text={fixFestivalText(id, f.subEvent)} />
          <p className="rounded-xl bg-soft px-4 py-3 text-xs leading-relaxed text-muted">
            {f.source === "custom" ? "축제로가 주최 측 안내를 바탕으로 직접 등록한 정보예요." : "축제 정보 출처: 한국관광공사 TourAPI."} 일정·요금은 주최 측 사정으로 바뀔 수 있으니 방문 전 공식 안내를 확인하세요.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-10">
          <SectionHeader title={`${f.region}의 다른 축제`} href={`/festival?region=${encodeURIComponent(f.region)}`} />
          <Carousel label={`${f.region}의 다른 축제 목록`}>
            {related.map((x) => <FestivalCard key={x.id} f={x} />)}
          </Carousel>
        </section>
      )}
    </>
  );
}

function Info({ label, children }: { label: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <div className="grid grid-cols-[72px_1fr] gap-3 px-4 py-3 text-sm">
      <dt className="font-semibold text-muted">{label}</dt>
      <dd className="whitespace-pre-line break-words text-ink">{children}</dd>
    </div>
  );
}

function TextBlock({ title, text }: { title: string; text?: string }) {
  if (!text) return null;
  return (
    <section>
      <h2 className="mb-3 text-lg font-bold text-ink md:text-xl">{title}</h2>
      <p className="whitespace-pre-line break-words leading-relaxed text-ink/90">{text}</p>
    </section>
  );
}
