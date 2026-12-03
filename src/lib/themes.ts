// 기획테마 정의 (서버·클라이언트 공용 — API 호출 없음)
// 축제 테마는 축제 이름의 키워드로 실제 TourAPI 축제를 골라 보여줍니다.

import type { Festival } from "@/data/home";
import type { PhotoKey } from "./photos";

/* ───────────────────────── 축제 테마 ───────────────────────── */

export type FestivalTheme = {
  slug: string;
  title: string;
  sub: string;
  desc: string;
  emoji: string;
  gradient: string;
  photo: PhotoKey;
  keywords: RegExp;
};

export const FESTIVAL_THEMES: FestivalTheme[] = [
  {
    slug: "christmas",
    photo: "theme-christmas",
    title: "크리스마스 & 해맞이",
    sub: "Christmas & Sunrise",
    desc: "크리스마스 마켓부터 새해 첫 해돋이까지, 연말연시를 채우는 축제",
    emoji: "🎅",
    gradient: "from-red-700 to-rose-500",
    keywords: /크리스마스|성탄|산타|해맞이|해넘이|일출|카운트다운|새해|연말|트리/,
  },
  {
    slug: "winter",
    photo: "theme-winter",
    title: "겨울 축제",
    sub: "Winter Festival",
    desc: "얼음낚시, 눈꽃, 겨울 바다까지 추울수록 더 신나는 축제",
    emoji: "❄️",
    gradient: "from-sky-700 to-blue-500",
    keywords: /겨울|얼음|빙어|송어|산천어|썰매|스키|눈꽃|눈사람|설경|빙판|윈터/,
  },
  {
    slug: "night",
    photo: "theme-night",
    title: "야경·빛 축제",
    sub: "Night & Light",
    desc: "불꽃, 등불, 미디어아트로 밤을 밝히는 축제",
    emoji: "🎆",
    gradient: "from-slate-900 to-violet-700",
    keywords: /빛|불꽃|조명|일루미|루미나리에|야경|유등|등불|연등|별빛|랜턴|라이트|미디어아트|야간/,
  },
  {
    slug: "food",
    photo: "theme-food",
    title: "먹거리·특산물 축제",
    sub: "Local Food",
    desc: "제철 특산물과 지역 먹거리를 맛보는 축제",
    emoji: "🦪",
    gradient: "from-amber-700 to-orange-500",
    keywords: /먹거리|음식|맛|특산|곶감|굴|과메기|방어|대게|김장|김치|군밤|고구마|딸기|한우|젓갈|미식|푸드|와인|막걸리|커피|빵|떡|귤|사과|홍시/,
  },
];

export const findFestivalTheme = (slug: string) => FESTIVAL_THEMES.find((t) => t.slug === slug);

export const festivalsForTheme = (theme: FestivalTheme, list: Festival[]) => list.filter((f) => theme.keywords.test(f.title));

/* ───────────────────────── 로컬 여행 ───────────────────────── */

export type LocalTrip = {
  city: string;
  copy: string;
  desc: string;
  emoji: string;
  gradient: string;
  photo: PhotoKey;
  region: string; // regions.ts의 시·도 이름
  signgu?: string[]; // TourAPI 법정동 시·군·구 코드. 구가 있는 시는 구 코드를 모두 적어야 함(시 코드로는 0건)
  match?: string; // 축제 주소에서 시·군을 가려낼 이름
};

export const LOCAL_TRIPS: LocalTrip[] = [
  { city: "서울", photo: "city-seoul", copy: "골목마다 연말 감성", desc: "고궁과 골목, 빛 축제가 어우러지는 도심 여행", emoji: "🌃", gradient: "from-indigo-700 to-purple-500", region: "서울" },
  { city: "부산", photo: "city-busan", copy: "겨울 바다와 야경", desc: "바다를 따라 걷고 다리 위 야경을 즐기는 항구 도시 여행", emoji: "🌉", gradient: "from-blue-700 to-sky-400", region: "부산" },
  { city: "강원", photo: "city-gangwon", copy: "눈꽃 가득한 산골", desc: "설산과 얼음 축제, 따뜻한 숙소까지 겨울 산골 여행", emoji: "🏂", gradient: "from-cyan-700 to-slate-400", region: "강원" },
  { city: "제주", photo: "city-jeju", copy: "동백꽃 피는 섬", desc: "오름과 바다, 귤밭 사이를 느리게 도는 섬 여행", emoji: "🌺", gradient: "from-rose-700 to-red-400", region: "제주" },
  { city: "전주", photo: "city-jeonju", copy: "한옥마을 겨울 산책", desc: "한옥 골목을 걷고 지역 음식을 맛보는 미식 여행", emoji: "🏮", gradient: "from-amber-700 to-yellow-500", region: "전북", signgu: ["111", "113"], match: "전주" },
];

export const findLocalTrip = (city: string) => LOCAL_TRIPS.find((t) => t.city === city);

/** 로컬 여행 섹션: TourAPI 관광타입별 */
export const LOCAL_SECTIONS = [
  { key: "see", title: "가볼 만한 곳", contentTypeId: "12" },
  { key: "culture", title: "문화 공간", contentTypeId: "14" },
  { key: "eat", title: "먹거리", contentTypeId: "39" },
  { key: "stay", title: "머물 곳", contentTypeId: "32" },
] as const;

/* ───────────────────────── MBTI 여행 ───────────────────────── */

export type MbtiTrip = {
  type: string;
  title: string;
  desc: string;
  tags: string[];
  /** 추천 체험·여행 카테고리 (experience.ts의 slug) */
  picks: string[];
  /** 축제를 함께 추천할지 */
  festival?: boolean;
  bg: string;
  fg: string;
  /** 카드·상단 배너 사진 (유형마다 다르게) */
  photo: PhotoKey;
};

const PAL = {
  slate: ["bg-slate-200", "text-slate-800"],
  sky: ["bg-sky-200", "text-sky-900"],
  emerald: ["bg-emerald-200", "text-emerald-900"],
  violet: ["bg-violet-200", "text-violet-900"],
  pink: ["bg-pink-200", "text-pink-900"],
  amber: ["bg-amber-200", "text-amber-900"],
  orange: ["bg-orange-200", "text-orange-900"],
  lime: ["bg-lime-200", "text-lime-900"],
} as const;

const MBTI_PHOTO: Record<string, PhotoKey> = {
  ISTJ: "cat-history", ISFJ: "cat-stay", INFJ: "cat-temple", INTJ: "cat-culture",
  ISTP: "cat-fishing", ISFP: "cat-arboretum", INFP: "cat-walk", INTP: "cat-nature",
  ESTP: "cat-leisure", ESFP: "theme-night", ENFP: "theme-food", ENTP: "cat-class",
  ESTJ: "area-capital", ESFJ: "cat-farm", ENFJ: "area-jeolla", ENTJ: "area-gangwon",
};

const m = (type: string, title: string, desc: string, tags: string[], picks: string[], pal: keyof typeof PAL, festival = false): MbtiTrip => ({
  type, title, desc, tags, picks, festival, bg: PAL[pal][0], fg: PAL[pal][1], photo: MBTI_PHOTO[type],
});

export const MBTI_TRIPS: MbtiTrip[] = [
  m("ISTJ", "검증된 명소를 차근차근", "동선과 시간표를 미리 짜 두면 마음이 편한 타입. 오래 사랑받아 온 역사 명소와 박물관이 잘 맞아요.", ["계획형여행", "검증된명소"], ["history", "culture"], "slate"),
  m("ISFJ", "조용히 쉬어 가는 힐링 여행", "북적이는 곳보다 편안한 곳이 좋은 타입. 정원과 수목원, 아늑한 숙소에서 쉬어 가세요.", ["힐링여행", "조용한숙소"], ["arboretum", "stay"], "sky"),
  m("INFJ", "생각이 정리되는 한적한 길", "혼자 걸으며 생각을 정리하는 시간이 소중한 타입. 고요한 사찰과 숲길을 추천해요.", ["사색여행", "한적한길"], ["temple", "walk"], "emerald"),
  m("INTJ", "깊이 알고 떠나는 여행", "한 주제를 깊이 파고드는 타입. 전시관과 역사 유적을 공부하듯 둘러보는 여행이 잘 맞아요.", ["깊이있는여행", "전시관투어"], ["culture", "history"], "violet"),
  m("ISTP", "혼자서도 즐거운 액티비티", "직접 몸을 움직여야 재미있는 타입. 조용한 낚시터나 레저 스포츠에 도전해 보세요.", ["혼행", "손맛"], ["fishing", "leisure"], "slate"),
  m("ISFP", "감성 가득한 느린 여행", "예쁜 풍경과 소소한 만들기를 좋아하는 타입. 정원 산책과 공예 클래스를 추천해요.", ["감성여행", "사진맛집"], ["arboretum", "class"], "pink"),
  m("INFP", "나만의 속도로 걷는 여행", "마음이 가는 대로 천천히 머무는 타입. 숲길을 걷고 원데이클래스로 추억을 만들어 보세요.", ["느린여행", "나만의기록"], ["walk", "class"], "lime"),
  m("INTP", "호기심을 채우는 탐험", "왜 그런지 알아야 직성이 풀리는 타입. 과학관·전시관과 독특한 자연 지형을 둘러보세요.", ["호기심여행", "자연탐구"], ["culture", "nature"], "sky"),
  m("ESTP", "짜릿한 액티브 여행", "가만히 있으면 심심한 타입. 바다와 레저 스포츠로 하루를 꽉 채워 보세요.", ["액티비티", "바다여행"], ["leisure", "sea"], "orange"),
  m("ESFP", "축제가 있는 곳이라면 어디든", "사람 많고 신나는 곳에서 에너지를 얻는 타입. 지금 열리는 축제와 바다를 함께 즐겨요.", ["축제덕후", "핫플투어"], ["sea", "leisure"], "orange", true),
  m("ENFP", "발길 닿는 대로 즉흥 여행", "계획보다 설렘이 먼저인 타입. 축제에 들렀다가 새로운 체험에 도전해 보세요.", ["즉흥여행", "새로운경험"], ["class", "farm"], "amber", true),
  m("ENTP", "남들 안 해 본 이색 체험", "흔한 코스는 지루한 타입. 이색 레저와 체험 클래스로 이야깃거리를 만들어 보세요.", ["이색체험", "도전여행"], ["leisure", "class"], "amber"),
  m("ESTJ", "알차고 효율적인 일정", "한정된 시간에 많이 보고 싶은 타입. 대표 관광지와 역사 명소를 한 번에 묶어 보세요.", ["알찬일정", "대표명소"], ["sight", "history"], "slate"),
  m("ESFJ", "함께라서 즐거운 여행", "가족·친구와 함께하는 시간이 소중한 타입. 농장 체험과 축제로 모두가 즐거운 하루를 보내요.", ["가족여행", "함께체험"], ["farm", "sea"], "pink", true),
  m("ENFJ", "모두가 즐기는 문화 여행", "일행의 취향까지 챙기는 타입. 다 같이 즐길 수 있는 전시와 체험 클래스를 추천해요.", ["함께하는여행", "문화체험"], ["culture", "class"], "violet"),
  m("ENTJ", "목표가 분명한 정복 여행", "가 보고 싶은 곳은 꼭 가야 하는 타입. 대표 관광지와 이름난 자연 명소를 정복해 보세요.", ["버킷리스트", "명소정복"], ["sight", "nature"], "emerald"),
];

export const findMbti = (type: string) => MBTI_TRIPS.find((t) => t.type.toLowerCase() === type.toLowerCase());
