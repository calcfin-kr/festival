import { PHOTOS, type PhotoKey } from "./photos";

// 체험·여행정보 카테고리 → TourAPI 검색 조건
// 분류는 TourAPI 신분류체계(lclsSystm1/2/3). 코드표는 lclsSystmCode2로 조회한 값 기준.
// 조건이 여러 개인 카테고리는 각각 받아서 합칩니다(건수가 적은 카테고리만).

export type Spec = { contentTypeId?: string; lclsSystm1?: string; lclsSystm2?: string; lclsSystm3?: string };

export type ExperienceCategory = {
  slug: string;
  label: string;
  emoji: string;
  desc: string;
  specs: Spec[];
};

const ls3 = (c3: string): Spec => ({ lclsSystm1: c3.slice(0, 2), lclsSystm2: c3.slice(0, 4), lclsSystm3: c3 });
const ls2 = (c2: string): Spec => ({ lclsSystm1: c2.slice(0, 2), lclsSystm2: c2 });
const ls1 = (c1: string): Spec => ({ lclsSystm1: c1 });

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  { slug: "sight", label: "관광지", emoji: "🏞️", desc: "전국의 대표 관광지", specs: [{ contentTypeId: "12" }] },
  { slug: "fishing", label: "낚시", emoji: "🎣", desc: "민물낚시·바다낚시 명소", specs: [ls3("LS020500"), ls3("LS020600")] },
  { slug: "farm", label: "농장", emoji: "🌾", desc: "체험농장·목장·어촌 체험마을", specs: [ls2("EX03")] },
  { slug: "leisure", label: "레저", emoji: "🚴", desc: "육상·수상·항공 레저스포츠", specs: [ls1("LS")] },
  { slug: "culture", label: "문화", emoji: "🎭", desc: "박물관·미술관·전시관", specs: [ls2("VE07")] },
  { slug: "sea", label: "바다", emoji: "🌊", desc: "해변·해수욕장", specs: [ls3("NA020900")] },
  { slug: "temple", label: "사찰", emoji: "🛕", desc: "전국의 사찰", specs: [ls3("HS030100")] },
  { slug: "walk", label: "산책", emoji: "🚶", desc: "숲길·자연휴양림", specs: [ls3("NA010200"), ls3("NA040600")] },
  { slug: "stay", label: "스테이", emoji: "🏡", desc: "호텔·펜션·캠핑 등 숙박", specs: [ls1("AC")] },
  { slug: "arboretum", label: "수목원", emoji: "🌳", desc: "수목원·정원", specs: [ls3("NA040700")] },
  { slug: "history", label: "역사", emoji: "🏯", desc: "고궁·성곽·민속마을 등 역사 유적지", specs: [ls2("HS01")] },
  { slug: "class", label: "원데이클래스", emoji: "🎨", desc: "공예·전통문화 체험", specs: [ls2("EX02"), ls2("EX01")] },
  { slug: "nature", label: "자연명소", emoji: "⛰️", desc: "산·계곡·호수·섬 등 자연관광지", specs: [ls1("NA")] },
];

export const findCategory = (slug: string) => EXPERIENCE_CATEGORIES.find((c) => c.slug === slug);

export const categoryHref = (slug: string) => (slug === "all" ? "/experience" : `/experience/${slug}`);

/** 카테고리 대표 사진 키 (photos.ts의 "cat-<slug>") */
export const categoryPhoto = (slug: string): PhotoKey | undefined => {
  const k = `cat-${slug}`;
  return k in PHOTOS ? (k as PhotoKey) : undefined;
};
