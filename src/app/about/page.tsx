import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "축제로 소개",
  description: "축제로를 누가 운영하고, 축제 정보를 어디서 받아 어떻게 정리하는지 소개합니다.",
};

const LINK = "font-semibold text-brand underline underline-offset-2";

export default function AboutPage() {
  return (
    <main className="flex-1">
      <PageHeader title="축제로 소개" sub="누가, 어떤 정보를, 어떻게 정리하는지 알려 드립니다" />
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-8 leading-relaxed text-ink/90 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-ink [&_li]:ml-5 [&_li]:list-disc">
        <section>
          <h2>어떤 사이트인가요</h2>
          <p>
            축제로는 전국의 축제 일정을 지도와 지역별로 찾고, 가기 전에 무엇을 준비하고 확인해야 하는지 정리한 사이트입니다.
            일정만 보고 출발했다가 요금이나 운영 시간을 몰라 헤매는 일을 줄이는 것이 목표예요.
          </p>
        </section>
        <section>
          <h2>정보는 어디서 오나요</h2>
          <ul className="space-y-2">
            <li><strong>축제 일정, 장소, 요금, 사진:</strong> 한국관광공사 TourAPI에서 하루에 한 번 받아 옵니다.</li>
            <li><strong>축제로 노트와 여행 가이드:</strong> 축제로 편집부가 씁니다. 등록된 요금과 시간을 비교하고 계산해서 고르는 데 필요한 내용을 정리합니다.</li>
          </ul>
        </section>
        <section>
          <h2>이렇게 씁니다</h2>
          <ul className="space-y-2">
            <li>축제로 노트에는 마지막으로 확인한 날짜를 적습니다.</li>
            <li>직접 다녀온 내용은 방문 날짜와 함께 따로 표시합니다. 표시가 없는 글은 공개된 정보를 바탕으로 정리한 글입니다.</li>
            <li>정보가 서로 맞지 않으면 그대로 두지 않고, 주최 측에 확인할 항목으로 알려 드립니다.</li>
            <li>축제 일정과 요금은 갑자기 바뀔 수 있으니, 출발 전에는 주최 측 안내를 꼭 확인해 주세요.</li>
          </ul>
        </section>
        <section>
          <h2>틀린 내용을 발견하셨다면</h2>
          <p>
            <Link href="/contact" className={LINK}>문의하기</Link>로 축제 이름과 틀린 부분을 알려 주세요. 확인한 뒤 고치겠습니다.
          </p>
        </section>
        <section>
          <h2>운영자</h2>
          <p>운영: {SITE.operator}</p>
          {SITE.contactEmail && <p>메일: <a href={`mailto:${SITE.contactEmail}`} className={LINK}>{SITE.contactEmail}</a></p>}
        </section>
      </div>
    </main>
  );
}
