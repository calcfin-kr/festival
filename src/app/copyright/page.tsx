import type { Metadata } from "next";
import PolicyPage, { orTbd } from "@/components/PolicyPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "저작권정책" };

export default function CopyrightPage() {
  return (
    <PolicyPage
      title="저작권정책"
      current="/copyright"
      intro={<p>{SITE.name}에 실린 정보와 사진은 출처에 따라 이용 조건이 다릅니다. 이용 전에 아래 내용을 확인해 주세요.</p>}
      sections={[
        {
          title: "한국관광공사 제공 정보",
          body: (
            <>
              <p>축제·관광지·숙박·음식점 등의 정보와 사진은 한국관광공사 TourAPI에서 제공받은 것으로, 저작권은 한국관광공사와 각 원저작자에게 있습니다.</p>
              <p>사진은 상세 페이지에 표시된 공공누리 유형에 따라 이용할 수 있습니다.</p>
              <ul>
                <li><strong>공공누리 제1유형</strong>: 출처를 표시하면 상업적 이용과 변경이 가능합니다.</li>
                <li><strong>공공누리 제3유형</strong>: 출처를 표시하면 상업적 이용은 가능하지만, 사진을 자르거나 고치는 등의 변경은 할 수 없습니다.</li>
              </ul>
              <p>메인 배너, 기획테마, 권역·카테고리 사진은 한국관광공사가 공공누리 제1유형으로 개방한 관광지 사진을 사용했으며, 화면에 맞게 자르고 어둡게 처리했습니다.</p>
              <p>출처는 &quot;한국관광공사&quot;와 같이 표시해 주세요. 이용 조건이 표시되지 않은 사진은 원저작자의 허락 없이 이용할 수 없습니다.</p>
            </>
          ),
        },
        {
          title: "축제로의 콘텐츠",
          body: <p>기획테마 문구, 화면 디자인, 일러스트 등 {SITE.name}가 직접 만든 콘텐츠의 저작권은 운영자에게 있으며, 허락 없이 복제하거나 배포할 수 없습니다.</p>,
        },
        {
          title: "지도",
          body: <p>지도 데이터의 저작권은 카카오 또는 OpenStreetMap 기여자에게 있으며, 각 서비스의 이용 조건을 따릅니다.</p>,
        },
        {
          title: "권리 침해 신고",
          body: <p>{SITE.name}에 실린 정보나 사진이 권리를 침해한다고 생각하시면 해당 페이지 주소와 내용을 문의하기 또는 {orTbd(SITE.contactEmail)}로 알려 주세요. 확인 후 게시 중단 등 필요한 조치를 하겠습니다.</p>,
        },
      ]}
    />
  );
}
