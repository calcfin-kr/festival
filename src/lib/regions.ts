// 시·도 짧은 이름과 대략적인 중심 좌표 (목록 순서 = 화면 표시 순서)
// 광주·전남은 통합(전남광주통합특별시)되어 "전남광주" 하나로 다룹니다.
export const REGION_CENTERS: Record<string, [number, number]> = {
  서울: [37.57, 126.98], 부산: [35.18, 129.08], 대구: [35.87, 128.6], 인천: [37.46, 126.71],
  대전: [36.35, 127.38], 울산: [35.54, 129.31], 세종: [36.48, 127.29],
  경기: [37.41, 127.52], 강원: [37.83, 128.16], 충북: [36.64, 127.49], 충남: [36.66, 126.67],
  전북: [35.72, 127.15], 전남광주: [35.0, 126.85], 경북: [36.49, 128.89], 경남: [35.46, 128.21],
  제주: [33.49, 126.5],
};

export const REGION_ORDER = Object.keys(REGION_CENTERS);

/** 시·도 이름 → TourAPI 법정동 시·도 코드(lDongRegnCd). 전남광주는 통합 코드 12만 쓰임(29·46은 0건) */
export const REGION_LDONG: Record<string, string> = {
  서울: "11", 부산: "26", 대구: "27", 인천: "28", 대전: "30", 울산: "31", 세종: "36",
  경기: "41", 강원: "51", 충북: "43", 충남: "44", 전북: "52", 전남광주: "12", 경북: "47", 경남: "48", 제주: "50",
};

/** 데이터에 실제로 있는 지역만, 표시 순서대로 */
export function regionsIn(list: { region: string }[]) {
  const has = new Set(list.map((f) => f.region));
  return REGION_ORDER.filter((r) => has.has(r));
}

export function nearestRegion(lat: number, lng: number) {
  let best = "";
  let min = Infinity;
  for (const [name, [a, b]] of Object.entries(REGION_CENTERS)) {
    const d = (a - lat) ** 2 + (b - lng) ** 2;
    if (d < min) { min = d; best = name; }
  }
  return best;
}

import type { PhotoKey } from "./photos";

/** 권역 → 소속 시·도 (메인 "권역별 추천 관광지") */
export type Area = { slug: string; name: string; en: string; emoji: string; gradient: string; photo: PhotoKey; regions: string[] };

export const AREAS: Area[] = [
  { slug: "capital", photo: "area-capital", name: "수도권", en: "Metropolitan", emoji: "🏙️", gradient: "from-blue-600 to-indigo-500", regions: ["서울", "인천", "경기"] },
  { slug: "gangwon", photo: "area-gangwon", name: "강원권", en: "Gangwon", emoji: "🏔️", gradient: "from-sky-600 to-cyan-400", regions: ["강원"] },
  { slug: "chungcheong", photo: "area-chungcheong", name: "충청권", en: "Chungcheong", emoji: "🌉", gradient: "from-amber-600 to-orange-400", regions: ["대전", "세종", "충북", "충남"] },
  { slug: "jeolla", photo: "area-jeolla", name: "전라권", en: "Jeolla", emoji: "🌾", gradient: "from-lime-600 to-green-400", regions: ["전북", "전남광주"] },
  { slug: "gyeongsang", photo: "area-gyeongsang", name: "경상권", en: "Gyeongsang", emoji: "🏯", gradient: "from-rose-600 to-pink-400", regions: ["부산", "대구", "울산", "경북", "경남"] },
  { slug: "jeju", photo: "area-jeju", name: "제주권", en: "Jeju", emoji: "🌴", gradient: "from-emerald-600 to-teal-400", regions: ["제주"] },
];

export const findArea = (slug: string) => AREAS.find((a) => a.slug === slug);
