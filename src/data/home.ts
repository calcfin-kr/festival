// 임시 데이터입니다. 나중에 한국관광공사 TourAPI 응답으로 교체하면 됩니다.

export type Festival = {
  id: string;
  title: string;
  start: string; // YYYY-MM-DD
  end: string;
  region: string; // 시·도
  place: string;
  emoji: string;
  gradient: string; // tailwind gradient classes (이미지 없을 때)
  image?: string;
  lat?: number;
  lng?: number;
};

export const heroSlides = [
  {
    id: "h1",
    eyebrow: "연말 특집",
    title: "겨울밤을 밝히는 빛축제",
    desc: "전국 곳곳의 일루미네이션과 크리스마스 마켓을 모았어요.",
    period: "2026.11.27 ~ 2027.01.31",
    emoji: "🎄",
    gradient: "from-rose-700 via-red-600 to-amber-500",
    href: "/theme/night",
    photo: "hero-night" as const,
    cta: "빛축제 보러 가기",
  },
  {
    id: "h2",
    eyebrow: "해맞이",
    title: "2027 새해 첫 일출 명소",
    desc: "동해안부터 남해 섬까지, 해돋이 행사 일정을 확인하세요.",
    period: "2026.12.31 ~ 2027.01.01",
    emoji: "🌅",
    gradient: "from-indigo-800 via-violet-700 to-orange-400",
    href: "/theme/christmas",
    photo: "hero-sunrise" as const,
    cta: "해맞이 행사 보기",
  },
  {
    id: "h3",
    eyebrow: "겨울 축제",
    title: "얼음낚시부터 눈썰매까지",
    desc: "아이와 함께 즐기는 겨울 체험 축제 모음.",
    period: "2027.01.03 ~ 2027.02.15",
    emoji: "⛄",
    gradient: "from-sky-700 via-cyan-600 to-teal-400",
    href: "/theme/winter",
    photo: "hero-winter" as const,
    cta: "겨울 축제 보기",
  },
];

export const categories = [
  { label: "관광지", emoji: "🏞️", slug: "sight" },
  { label: "낚시", emoji: "🎣", slug: "fishing" },
  { label: "농장", emoji: "🌾", slug: "farm" },
  { label: "레저", emoji: "🚴", slug: "leisure" },
  { label: "문화", emoji: "🎭", slug: "culture" },
  { label: "바다", emoji: "🌊", slug: "sea" },
  { label: "사찰", emoji: "🛕", slug: "temple" },
  { label: "산책", emoji: "🚶", slug: "walk" },
  { label: "스테이", emoji: "🏡", slug: "stay" },
  { label: "수목원", emoji: "🌳", slug: "arboretum" },
  { label: "역사", emoji: "🏯", slug: "history" },
  { label: "원데이클래스", emoji: "🎨", slug: "class" },
  { label: "자연명소", emoji: "⛰️", slug: "nature" },
  { label: "전체보기", emoji: "➕", slug: "all" },
];

export const festivals: Festival[] = [
  { id: "f1", title: "도심 빛 정원 페스티벌", start: "2026-11-27", end: "2027-01-31", region: "서울", place: "서울 중구", emoji: "✨", gradient: "from-violet-600 to-fuchsia-500" },
  { id: "f2", title: "바닷가 해맞이 축제", start: "2026-12-31", end: "2027-01-01", region: "강원", place: "강원 강릉시", emoji: "🌅", gradient: "from-orange-500 to-amber-400" },
  { id: "f3", title: "얼음나라 송어 축제", start: "2027-01-03", end: "2027-02-01", region: "강원", place: "강원 평창군", emoji: "🐟", gradient: "from-cyan-600 to-sky-400" },
  { id: "f4", title: "항구 크리스마스 마켓", start: "2026-12-05", end: "2026-12-28", region: "부산", place: "부산 중구", emoji: "🎄", gradient: "from-red-600 to-green-600" },
  { id: "f5", title: "호수공원 불꽃 축제", start: "2026-12-20", end: "2026-12-31", region: "경기", place: "경기 파주시", emoji: "🎆", gradient: "from-indigo-700 to-pink-500" },
  { id: "f6", title: "온천 겨울 밤 축제", start: "2026-12-12", end: "2027-01-10", region: "대전", place: "대전 유성구", emoji: "♨️", gradient: "from-rose-500 to-orange-400" },
  { id: "f7", title: "귤 따기 체험 한마당", start: "2026-11-15", end: "2027-01-15", region: "제주", place: "제주 서귀포시", emoji: "🍊", gradient: "from-orange-500 to-yellow-400" },
  { id: "f8", title: "별빛 천문 탐사대", start: "2026-12-01", end: "2027-02-28", region: "충북", place: "충북 괴산군", emoji: "🔭", gradient: "from-slate-800 to-indigo-600" },
  { id: "f9", title: "해안 철새 탐조 축제", start: "2026-12-10", end: "2027-01-20", region: "충남", place: "충남 서산시", emoji: "🦢", gradient: "from-teal-600 to-emerald-400" },
];

export const reviews = [
  { id: "r1", place: "계곡 캠핑장", text: "아이들이 놀기 딱 좋은 수심이라 매년 찾게 돼요. 물이 맑아서 물고기 잡는 재미도 쏠쏠했어요.", author: "여행하는곰", emoji: "🏕️", gradient: "from-green-600 to-emerald-400" },
  { id: "r2", place: "호숫가 놀이공원", text: "입장료 없이 산책할 수 있어서 좋았고, 해질녘 관람차 불빛이 정말 예뻤어요.", author: "주말나들이", emoji: "🎡", gradient: "from-pink-600 to-orange-400" },
  { id: "r3", place: "폐교 미술관", text: "교실과 복도를 그대로 살린 전시가 감성적이에요. 사진 찍기 너무 좋았습니다.", author: "사진찍는날", emoji: "🖼️", gradient: "from-amber-600 to-yellow-300" },
  { id: "r4", place: "새 체험 공원", text: "새들에게 직접 먹이도 주고 만져볼 수 있어서 아이들이 정말 좋아했어요.", author: "두아이맘", emoji: "🦜", gradient: "from-sky-600 to-lime-400" },
  { id: "r5", place: "유등 축제", text: "앱에서 일정 확인하고 가족들과 다녀왔어요. 강 위의 등불이 장관이었습니다.", author: "등불사랑", emoji: "🏮", gradient: "from-red-700 to-amber-400" },
  { id: "r6", place: "직업 체험관", text: "생각보다 규모가 크고 주차장도 넉넉해서 편했어요. 아이가 또 가자고 하네요.", author: "아빠는운전수", emoji: "👩‍🚒", gradient: "from-blue-600 to-cyan-400" },
];
