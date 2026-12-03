// ─────────────────────────────────────────────────────────────
// 직접 등록하는 축제
// 한국관광공사 TourAPI에 없는 축제를 여기에 적으면 사이트 전체(메인·지역별 축제·지도·
// 기획테마·검색)에 TourAPI 축제와 함께 나타납니다.
//
// · 저장하면 개발 서버에는 바로, 배포한 사이트에는 다시 배포한 뒤 반영돼요.
// · 상세 페이지 주소: /festival/c-<id>   (예: id가 "lantern-2026"이면 /festival/c-lantern-2026)
// · 종료일이 지나면 목록에서 자동으로 빠집니다. 지우지 않아도 돼요.
// · 같은 이름의 축제가 나중에 TourAPI에 올라오면 TourAPI 쪽을 보여주고 이 항목은 숨겨요.
// · 사진은 public/festivals/ 폴더에 넣고 "/festivals/파일이름.jpg"처럼 적으세요.
//   (다른 사이트의 사진은 저작권을 확인한 뒤, 그 사이트 주소를 next.config.ts의 images에 추가해야 해요)
// ─────────────────────────────────────────────────────────────

export type CustomFestival = {
  /** 영문 소문자·숫자·하이픈. 한 번 정하면 바꾸지 마세요 (주소가 바뀜) */
  id: string;
  title: string;
  /** "YYYY-MM-DD" */
  start: string;
  end: string;
  /** 도로명 주소. 앞부분("부산광역시 …")으로 지역을 자동 판단 */
  address: string;
  /** 지도에 표시하려면 위도·경도 (카카오맵에서 장소 우클릭 → 좌표 확인 등) */
  lat?: number;
  lng?: number;
  /** 사진이 없을 때 보여줄 이모지 */
  emoji?: string;
  image?: string;
  /** 사진 출처 표기 (예: "OO구청 제공") */
  imageCredit?: string;
  eventPlace?: string;
  playtime?: string;
  fee?: string;
  sponsor?: string;
  tel?: string;
  homepage?: string;
  /** 소개 (빈 줄로 문단 구분) */
  overview?: string;
  program?: string;
  /** true면 사이트에 표시하지 않음 (임시로 내릴 때) */
  hidden?: boolean;
};

export const CUSTOM_FESTIVALS: CustomFestival[] = [
  // 예시 — 실제 축제로 바꾸거나 hidden: true 상태로 두세요.
  {
    id: "example-lantern",
    title: "(예시) 동네 골목 등불 축제",
    start: "2026-12-12",
    end: "2026-12-14",
    address: "서울특별시 종로구 세종대로 172",
    lat: 37.5718,
    lng: 126.9769,
    emoji: "🏮",
    eventPlace: "광화문광장 일대",
    playtime: "18:00 ~ 22:00",
    fee: "무료",
    sponsor: "(주최 기관)",
    overview: `직접 등록한 축제가 어떻게 보이는지 확인하기 위한 예시예요.

src/data/customFestivals.ts 파일에서 내용을 바꾸거나 hidden: true로 숨길 수 있어요.`,
    hidden: process.env.NODE_ENV === "production", // 예시는 개발 모드에서만 보여요
  },
];
