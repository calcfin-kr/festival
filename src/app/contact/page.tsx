import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { SITE } from "@/lib/site";
import ContactForm from "./ContactForm";

export const metadata: Metadata = { title: "문의하기", description: "축제로 서비스 이용 문의와 자주 묻는 질문" };

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "축제 일정이 실제와 달라요.",
    a: <>축제 정보는 한국관광공사 TourAPI에서 약 1시간마다 받아 옵니다. 주최 측이 일정을 바꾼 뒤 반영되기까지 시간이 걸릴 수 있어요. 방문 전 축제 상세 페이지의 홈페이지나 문의처에서 꼭 확인해 주세요.</>,
  },
  {
    q: "우리 축제(업체)를 등록하고 싶어요.",
    a: <>축제로는 한국관광공사에 등록된 정보를 보여드려요. 한국관광공사 관광정보에 등록되면 축제로에도 자동으로 나타납니다.</>,
  },
  {
    q: "광주나 전남 지역이 목록에 없어요.",
    a: <>두 지역은 통합되어 <strong>&quot;전남광주&quot;</strong>로 표시됩니다. <Link href="/notice/3" className="text-brand underline">관련 공지</Link>를 확인해 주세요.</>,
  },
  {
    q: "내 주변 축제는 어떻게 찾나요? 위치 정보가 저장되나요?",
    a: <>&quot;내 주변 축제&quot;나 지도의 내 위치 버튼을 누르면 브라우저가 위치 권한을 묻습니다. 위치는 내 기기 안에서 가까운 지역을 고르는 데만 쓰이고 서버로 보내거나 저장하지 않아요. 자세한 내용은 <Link href="/privacy" className="text-brand underline">개인정보 처리방침</Link>을 확인하세요.</>,
  },
  {
    q: "사진을 가져다 써도 되나요?",
    a: <>사진마다 공공누리 유형이 다르니 <Link href="/copyright" className="text-brand underline">저작권정책</Link>을 확인해 주세요.</>,
  },
];

export default function ContactPage() {
  return (
    <main className="flex-1">
      <PageHeader title="문의하기" sub="궁금한 점은 먼저 자주 묻는 질문을 확인해 주세요." />
      <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] gap-10 px-4 py-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <section>
          <h2 className="mb-4 text-lg font-bold text-ink">자주 묻는 질문</h2>
          <div className="divide-y divide-line border-y border-line">
            {FAQ.map((f) => (
              <details key={f.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-2 py-4 font-semibold text-ink hover:bg-soft">
                  <span><span className="mr-2 text-brand">Q.</span>{f.q}</span>
                  <span aria-hidden className="text-muted transition group-open:rotate-180">⌄</span>
                </summary>
                <p className="px-2 pb-4 text-sm leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section>
          <h2 className="mb-4 text-lg font-bold text-ink">메일로 문의하기</h2>
          {SITE.contactEmail ? (
            <ContactForm email={SITE.contactEmail} />
          ) : (
            <p className="rounded-2xl bg-soft px-4 py-6 text-sm text-muted">문의 메일 창구를 준비 중이에요.</p>
          )}
        </section>
      </div>
    </main>
  );
}
