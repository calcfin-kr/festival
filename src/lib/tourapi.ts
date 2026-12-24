// 한국관광공사 TourAPI (국문 관광정보 서비스 KorService2) — 서버 전용 모듈
// 클라이언트 컴포넌트에서 import 하지 마세요 (API 키 노출 방지).
import { cacheLife } from "next/cache";
import { CUSTOM_FESTIVALS, type CustomFestival } from "@/data/customFestivals";
import { festivals as mockFestivals, type Festival } from "@/data/home";

const BASE = "https://apis.data.go.kr/B551011/KorService2";

export type FestivalFeed = {
  items: Festival[];
  source: "tourapi" | "mock" | "unavailable"; // unavailable: TourAPI 일시 오류 (실제 사이트에서 빈 목록으로 대체)
  month: number; // 기준 월 (KST)
  today: string; // YYYY-MM-DD (KST)
  error?: string;
};

type RawFestival = {
  contentid: string;
  title: string;
  addr1?: string;
  eventstartdate?: string; // YYYYMMDD
  eventenddate?: string;
  firstimage?: string;
  firstimage2?: string;
  mapx?: string; // 경도
  mapy?: string; // 위도
  lDongRegnCd?: string;
};

// 주소 첫 단어 → 짧은 시·도 이름
const SIDO: Record<string, string> = {
  서울특별시: "서울", 서울시: "서울", 부산광역시: "부산", 대구광역시: "대구", 인천광역시: "인천",
  대전광역시: "대전", 울산광역시: "울산", 세종특별자치시: "세종",
  // 광주·전남은 통합(전남광주통합특별시)되어 하나로 묶음. 옛 주소도 같은 지역으로 처리
  전남광주통합특별시: "전남광주", 광주광역시: "전남광주", 전라남도: "전남광주",
  경기도: "경기", 강원특별자치도: "강원", 강원도: "강원", 충청북도: "충북", 충청남도: "충남",
  전북특별자치도: "전북", 전라북도: "전북", 경상북도: "경북", 경상남도: "경남",
  제주특별자치도: "제주", 제주도: "제주",
};

// 법정동 시·도 코드 → 짧은 이름 (주소가 비어 있을 때 대비)
const LDONG: Record<string, string> = {
  "11": "서울", "12": "전남광주", "26": "부산", "27": "대구", "28": "인천", "29": "전남광주", "30": "대전",
  "31": "울산", "36": "세종", "41": "경기", "43": "충북", "44": "충남", "46": "전남광주",
  "47": "경북", "48": "경남", "50": "제주", "51": "강원", "52": "전북",
};

const GRADIENTS = [
  "from-violet-600 to-fuchsia-500", "from-orange-500 to-amber-400", "from-cyan-600 to-sky-400",
  "from-rose-600 to-pink-400", "from-indigo-700 to-blue-500", "from-emerald-600 to-teal-400",
];

const toDash = (d?: string) => (d && d.length === 8 ? `${d.slice(0, 4)}-${d.slice(4, 6)}-${d.slice(6, 8)}` : "");
export const https = (u?: string) => (u ? u.replace(/^http:\/\//, "https://") : undefined);

/** 주소 첫 단어(또는 법정동 코드)로 짧은 시·도 이름과 "시·도 시·군·구" 표기를 만듦 */
export function regionOf(addr1?: string, lDongRegnCd?: string) {
  const [first = "", second = ""] = (addr1 ?? "").split(/\s+/);
  const region = SIDO[first] ?? (lDongRegnCd ? LDONG[lDongRegnCd] : undefined) ?? (first || "기타");
  return { region, place: [region, second].filter(Boolean).join(" ") };
}

export const GRADIENT_AT = (i: number) => GRADIENTS[i % GRADIENTS.length];

function normalize(r: RawFestival, i: number): Festival {
  const { region, place } = regionOf(r.addr1, r.lDongRegnCd);
  return {
    id: r.contentid,
    title: r.title,
    start: toDash(r.eventstartdate),
    end: toDash(r.eventenddate),
    region,
    place,
    emoji: "🎪",
    gradient: GRADIENTS[i % GRADIENTS.length],
    image: https(r.firstimage || r.firstimage2),
    lat: r.mapy ? Number(r.mapy) : undefined,
    lng: r.mapx ? Number(r.mapx) : undefined,
  };
}

const PAGE_SIZE = 100;
const MAX_PAGES = 10;

type ApiResponse<T> = {
  response?: {
    header?: { resultCode?: string; resultMsg?: string };
    body?: { totalCount?: number; items?: { item?: T[] | T } | "" };
  };
};

/** 환경변수의 서비스키. 인코딩 키(% 포함)를 넣어도 동작하도록 한 번 디코딩 */
export function getKey() {
  const raw = process.env.TOUR_API_KEY?.trim();
  if (!raw) return null;
  return raw.includes("%") ? decodeURIComponent(raw) : raw;
}

/** TourAPI 공통 호출: 오류 코드/XML 응답을 예외로 바꾸고 item 배열을 돌려줌 */
export async function callApi<T>(key: string, op: string, extra: Record<string, string>) {
  const params = new URLSearchParams({
    serviceKey: key,
    MobileOS: "ETC",
    MobileApp: "festival-web",
    _type: "json",
    ...extra,
  });
  const res = await fetch(`${BASE}/${op}?${params}`);
  const text = await res.text();
  let json: ApiResponse<T>;
  try {
    json = JSON.parse(text);
  } catch {
    // 키 오류 등은 XML로 응답이 옴
    const code = text.match(/<returnAuthMsg>(.*?)<\/returnAuthMsg>/)?.[1] ?? text.slice(0, 120);
    throw new Error(`TourAPI 응답 오류: ${code}`);
  }
  const r = json.response;
  if (r?.header?.resultCode !== "0000") {
    throw new Error(`TourAPI ${r?.header?.resultCode}: ${r?.header?.resultMsg}`);
  }
  const raw = r.body?.items && typeof r.body.items === "object" ? r.body.items.item ?? [] : [];
  return { items: Array.isArray(raw) ? raw : [raw], totalCount: Number(r.body?.totalCount ?? 0) };
}

const fetchPage = (key: string, eventStartDate: string, pageNo: number) =>
  callApi<RawFestival>(key, "searchFestival2", {
    arrange: "R", // 생성일순 + 대표이미지 있는 항목 우선
    numOfRows: String(PAGE_SIZE),
    pageNo: String(pageNo),
    eventStartDate,
  });

/**
 * 정렬: ① 아직 시작 전인 축제를 시작일이 가까운 순으로 먼저,
 *       ② 그다음 진행 중인 축제를 종료일이 가까운 순으로 (곧 끝나는 것 먼저 — 1년짜리 상설 행사는 뒤로 밀림)
 */
export function sortUpcomingFirst(list: Festival[], today: string): Festival[] {
  const upcoming = list.filter((f) => f.start > today).sort((a, b) => a.start.localeCompare(b.start));
  const ongoing = list.filter((f) => f.start <= today).sort((a, b) => a.end.localeCompare(b.end));
  return [...upcoming, ...ongoing];
}

/* ───────────────────────── 직접 등록한 축제 ───────────────────────── */

const CUSTOM_PREFIX = "c-";
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const sameTitle = (s: string) => s.replace(/[\s()（）\[\]·]/g, "").toLowerCase();

function customToFestival(c: CustomFestival, i: number): Festival {
  const { region, place } = regionOf(c.address);
  return {
    id: CUSTOM_PREFIX + c.id,
    title: c.title,
    start: c.start,
    end: c.end,
    region,
    place,
    emoji: c.emoji ?? "🎪",
    gradient: GRADIENTS[(i + 3) % GRADIENTS.length],
    image: c.image,
    lat: c.lat,
    lng: c.lng,
  };
}

/** 표시할 수 있는 직접 등록 축제 (형식 오류·숨김 제외). 잘못된 항목은 개발 콘솔에 경고 */
function validCustom() {
  return CUSTOM_FESTIVALS.filter((c) => {
    const problem =
      !/^[a-z0-9-]+$/.test(c.id) ? "id는 영문 소문자·숫자·하이픈만" :
      !DATE_RE.test(c.start) || !DATE_RE.test(c.end) ? "날짜는 YYYY-MM-DD 형식" :
      c.end < c.start ? "종료일이 시작일보다 빠름" :
      !c.title.trim() || !c.address.trim() ? "title·address는 필수" : "";
    if (problem) console.warn(`[customFestivals] "${c.id}" 건너뜀: ${problem}`);
    return !problem && !c.hidden;
  });
}

/** TourAPI(또는 임시) 목록에 직접 등록 축제를 합침. 끝난 축제와 같은 이름이 이미 있는 축제는 제외 */
function withCustom(list: Festival[], today: string) {
  const titles = new Set(list.map((f) => sameTitle(f.title)));
  const extra = validCustom()
    .filter((c) => c.end >= today && !titles.has(sameTitle(c.title)))
    .map(customToFestival);
  return [...list, ...extra];
}

/**
 * 오늘(KST) 기준 진행 중이거나 예정된 축제 목록. 하루 1번 새로 받음 (cacheLife "tour").
 * "use cache: remote" — 서버 여러 대가 같은 캐시를 함께 써서 TourAPI 호출을 줄임
 * (Vercel은 요청마다 다른 서버가 뜰 수 있어 일반 "use cache"만으로는 매번 다시 호출됨)
 */
export async function getFestivals(): Promise<FestivalFeed> {
  "use cache: remote";

  const kst = new Date(Date.now() + 9 * 3600_000);
  const today = kst.toISOString().slice(0, 10).replaceAll("-", "");
  const month = kst.getUTCMonth() + 1;
  const todayDash = toDash(today);

  // 실제 사이트(production)에는 임시 데이터를 절대 내보내지 않음 — 실패하면 오류를 던져서
  // 배포(빌드)가 실패하게 하고, Vercel은 직전 정상 배포를 그대로 유지함
  const isProd = process.env.NODE_ENV === "production";

  const key = getKey();
  if (!key) {
    if (isProd) throw new Error("TOUR_API_KEY 미설정 — 실제 사이트에는 임시 데이터를 내보내지 않습니다");
    cacheLife("minutes");
    return { items: sortUpcomingFirst(withCustom(mockFestivals, todayDash), todayDash), source: "mock", month, today: todayDash, error: "TOUR_API_KEY 미설정" };
  }

  try {
    // 전체 건수를 모두 받아올 때까지 100건씩 페이지를 넘김 (안전장치: 최대 10페이지)
    const rawAll: RawFestival[] = [];
    for (let pageNo = 1; pageNo <= MAX_PAGES; pageNo++) {
      const { items, totalCount } = await fetchPage(key, today, pageNo);
      rawAll.push(...items);
      if (rawAll.length >= totalCount || items.length === 0) break;
    }
    // 페이지 경계에서 중복이 생길 수 있어 contentid로 한 번 거름
    const seen = new Set<string>();
    const list = rawAll
      .filter((r) => (seen.has(r.contentid) ? false : (seen.add(r.contentid), true)))
      .map(normalize)
      .filter((f) => f.start && f.end);

    cacheLife("tour");
    return { items: sortUpcomingFirst(withCustom(list, todayDash), todayDash), source: "tourapi", month, today: todayDash };
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    console.error("[tourapi]", msg);
    if (isProd) throw e;
    cacheLife("minutes"); // 실패 시 짧게 캐시하고 곧 다시 시도
    return { items: sortUpcomingFirst(withCustom(mockFestivals, todayDash), todayDash), source: "mock", month, today: todayDash, error: msg };
  }
}

/**
 * 요청마다 그려지는 페이지(축제 목록 필터, 축제·관광지 상세, 검색)용.
 * TourAPI가 실패하면 오류 화면 대신 빈 목록을 돌려줌 — 임시(가짜) 축제는 보여주지 않음.
 * 빌드 중 실패는 그대로 실패시켜서 Vercel이 직전 정상 배포를 유지하게 함.
 */
export async function getFestivalsSafe(): Promise<FestivalFeed> {
  try {
    return await getFestivals();
  } catch (e) {
    if (process.env.NEXT_PHASE === "phase-production-build") throw e;
    const kst = new Date(Date.now() + 9 * 3600_000);
    const today = kst.toISOString().slice(0, 10);
    return {
      items: sortUpcomingFirst(withCustom([], today), today),
      source: "unavailable",
      month: kst.getUTCMonth() + 1,
      today,
      error: e instanceof Error ? e.message : String(e),
    };
  }
}

/* ───────────────────────── 축제 상세 ───────────────────────── */

/** credit: 사진 출처 (없으면 "한국관광공사") */
export type FestivalImage = { url: string; thumb: string; license?: string; credit?: string };

export type FestivalDetail = Festival & {
  address: string;
  eventPlace?: string;
  playtime?: string;
  fee?: string;
  discount?: string;
  ageLimit?: string;
  spendTime?: string;
  sponsor?: string;
  sponsorTel?: string;
  tel?: string;
  homepage?: string;
  bookingPlace?: string;
  overview?: string;
  program?: string;
  subEvent?: string;
  images: FestivalImage[];
  /** 정보 출처: TourAPI 또는 직접 등록 */
  source?: "tourapi" | "custom";
};

type RawCommon = RawFestival & {
  addr2?: string; tel?: string; telname?: string; homepage?: string; overview?: string; cpyrhtDivCd?: string;
};
type RawIntro = {
  sponsor1?: string; sponsor1tel?: string; eventplace?: string; playtime?: string; eventhomepage?: string;
  agelimit?: string; bookingplace?: string; subevent?: string; program?: string; usetimefestival?: string;
  discountinfofestival?: string; spendtimefestival?: string; eventstartdate?: string; eventenddate?: string;
};
type RawImage = { originimgurl?: string; smallimageurl?: string; cpyrhtDivCd?: string };

const ENTITIES: Record<string, string> = { "&nbsp;": " ", "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#39;": "'" };

/** TourAPI 텍스트에 섞여 오는 <br>, 태그, HTML 엔티티를 정리해 순수 텍스트로 */
export function cleanText(v?: string) {
  if (!v) return undefined;
  const t = v
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&(nbsp|amp|lt|gt|quot|#39);/g, (m) => ENTITIES[m])
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  return t || undefined;
}

/** 홈페이지 필드는 <a href="..."> 형태로 오기도 해서 http(s) 주소만 뽑아냄 */
export function pickUrl(...vals: (string | undefined)[]) {
  for (const v of vals) {
    if (!v) continue;
    const m = v.match(/href\s*=\s*["']([^"']+)["']/i)?.[1] ?? v.match(/(https?:\/\/[^\s"'<>]+|www\.[^\s"'<>]+)/i)?.[1];
    if (!m) continue;
    const url = m.startsWith("www.") ? `https://${m}` : m;
    if (/^https?:\/\//i.test(url)) return url;
  }
  return undefined;
}

/** cpyrhtDivCd(Type1, Type3 …) → "공공누리 제1유형" */
export const licenseLabel = (c?: string) => (c?.match(/Type(\d)/i) ? `공공누리 제${c.match(/Type(\d)/i)![1]}유형` : undefined);

/** 축제 상세 (공통정보 + 소개정보 + 이미지). 없는 ID면 null. 하루 캐시 (cacheLife "tour") */
export async function getFestivalDetail(id: string): Promise<FestivalDetail | null> {
  "use cache";

  // 직접 등록한 축제 (끝난 축제도 상세는 보여줌)
  if (id.startsWith(CUSTOM_PREFIX)) {
    cacheLife("tour");
    const all = validCustom();
    const i = all.findIndex((c) => CUSTOM_PREFIX + c.id === id);
    if (i < 0) return null;
    const c = all[i];
    return {
      ...customToFestival(c, i),
      address: c.address,
      eventPlace: c.eventPlace,
      playtime: c.playtime,
      fee: c.fee,
      sponsor: c.sponsor,
      tel: c.tel,
      homepage: c.homepage,
      overview: c.overview,
      program: c.program,
      images: c.image ? [{ url: c.image, thumb: c.image, credit: c.imageCredit ?? "주최 측" }] : [],
      source: "custom",
    };
  }

  const key = getKey();
  // 키가 없거나 임시 데이터 ID(f1 …)면 임시 데이터로 대체
  if (!key || !/^\d+$/.test(id)) {
    cacheLife("minutes");
    if (process.env.NODE_ENV === "production") return null; // 실제 사이트에선 임시 축제 페이지 없음 (404)
    const m = mockFestivals.find((f) => f.id === id);
    return m ? { ...m, address: m.place, images: [], overview: "임시 데이터입니다. TourAPI 키를 설정하면 실제 축제 정보가 표시됩니다." } : null;
  }

  try {
    const [common, intro, images] = await Promise.all([
      callApi<RawCommon>(key, "detailCommon2", { contentId: id }),
      callApi<RawIntro>(key, "detailIntro2", { contentId: id, contentTypeId: "15" }),
      callApi<RawImage>(key, "detailImage2", { contentId: id, imageYN: "Y" }),
    ]);
    const c = common.items[0];
    if (!c) {
      cacheLife("tour");
      return null;
    }
    const i = intro.items[0] ?? {};
    const base = normalize({ ...c, eventstartdate: i.eventstartdate, eventenddate: i.eventenddate }, 0);

    // 대표 이미지 + 추가 이미지 (중복 제거)
    const gallery: FestivalImage[] = [];
    const add = (url?: string, thumb?: string, code?: string) => {
      const u = https(url);
      if (u && !gallery.some((g) => g.url === u)) gallery.push({ url: u, thumb: https(thumb) ?? u, license: licenseLabel(code) });
    };
    add(c.firstimage, c.firstimage2, c.cpyrhtDivCd);
    for (const img of images.items) add(img.originimgurl, img.smallimageurl, img.cpyrhtDivCd);

    cacheLife("tour");
    return {
      ...base,
      title: cleanText(c.title) ?? c.title,
      address: [c.addr1, c.addr2].filter(Boolean).join(" "),
      eventPlace: cleanText(i.eventplace),
      playtime: cleanText(i.playtime),
      fee: cleanText(i.usetimefestival),
      discount: cleanText(i.discountinfofestival),
      ageLimit: cleanText(i.agelimit),
      spendTime: cleanText(i.spendtimefestival),
      sponsor: cleanText(i.sponsor1),
      sponsorTel: cleanText(i.sponsor1tel),
      tel: cleanText(c.tel),
      homepage: pickUrl(i.eventhomepage, c.homepage),
      bookingPlace: cleanText(i.bookingplace),
      overview: cleanText(c.overview),
      program: cleanText(i.program),
      subEvent: cleanText(i.subevent),
      images: gallery,
    };
  } catch (e) {
    console.error("[tourapi] detail", id, e instanceof Error ? e.message : e);
    cacheLife("minutes");
    throw e; // 상세는 임시 데이터로 대체할 수 없으므로 오류 화면으로
  }
}
