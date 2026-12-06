// 체험·여행정보(관광지·레저·숙박 등) TourAPI 조회 — 서버 전용
import { cacheLife } from "next/cache";
import { EXPERIENCE_CATEGORIES, findCategory, type Spec } from "./experience";
import { REGION_LDONG } from "./regions";
import { callApi, cleanText, getKey, GRADIENT_AT, https, licenseLabel, pickUrl, regionOf, type FestivalImage } from "./tourapi";

export const PLACE_PAGE_SIZE = 16;

/** TourAPI 관광타입 → 화면 표시 이름 */
const TYPE_LABEL: Record<string, string> = {
  "12": "관광지", "14": "문화시설", "15": "축제·행사", "25": "여행코스", "28": "레포츠", "32": "숙박", "38": "쇼핑", "39": "음식점",
};

export type Place = {
  id: string;
  contentTypeId: string;
  title: string;
  typeLabel: string;
  region: string;
  place: string;
  image?: string;
  gradient: string;
  lat?: number;
  lng?: number;
  modified: string;
};

type RawPlace = {
  contentid: string; contenttypeid: string; title: string; addr1?: string; lDongRegnCd?: string;
  firstimage?: string; firstimage2?: string; mapx?: string; mapy?: string; modifiedtime?: string;
};

function toPlace(r: RawPlace, i: number): Place {
  const { region, place } = regionOf(r.addr1, r.lDongRegnCd);
  return {
    id: r.contentid,
    contentTypeId: r.contenttypeid,
    title: cleanText(r.title) ?? r.title,
    typeLabel: TYPE_LABEL[r.contenttypeid] ?? "여행정보",
    region,
    place,
    image: https(r.firstimage || r.firstimage2),
    gradient: GRADIENT_AT(i),
    lat: r.mapy ? Number(r.mapy) : undefined,
    lng: r.mapx ? Number(r.mapx) : undefined,
    modified: r.modifiedtime ?? "",
  };
}

const specParams = (spec: Spec, region: string) => {
  const p: Record<string, string> = {};
  for (const [k, v] of Object.entries(spec)) if (v) p[k] = v;
  const code = REGION_LDONG[region];
  if (code) p.lDongRegnCd = code;
  return p;
};

export type PlacePage = { items: Place[]; total: number; page: number; totalPages: number };

/**
 * 카테고리별 장소 목록. arrange=Q: 대표이미지가 있는 항목만, 수정일 최신순.
 * - 조건이 하나: TourAPI 페이지를 그대로 사용
 * - 조건이 여러 개: 조건마다 최대 300건 받아 합친 뒤 여기서 나눔 (건수가 적은 카테고리만 이렇게 설정)
 */
export async function getPlaces(slug: string, region: string, page: number): Promise<PlacePage | null> {
  "use cache";
  cacheLife("tour");

  const cat = findCategory(slug);
  const key = getKey();
  if (!cat) return null;
  if (!key) return { items: [], total: 0, page: 1, totalPages: 1 };

  if (cat.specs.length === 1) {
    const { items, totalCount } = await callApi<RawPlace>(key, "areaBasedList2", {
      ...specParams(cat.specs[0], region),
      arrange: "Q",
      numOfRows: String(PLACE_PAGE_SIZE),
      pageNo: String(page),
    });
    return {
      items: items.map((r, i) => toPlace(r, i)),
      total: totalCount,
      page,
      totalPages: Math.max(1, Math.ceil(totalCount / PLACE_PAGE_SIZE)),
    };
  }

  const all: RawPlace[] = [];
  for (const spec of cat.specs) {
    for (let pageNo = 1; pageNo <= 3; pageNo++) {
      const { items, totalCount } = await callApi<RawPlace>(key, "areaBasedList2", {
        ...specParams(spec, region),
        arrange: "Q",
        numOfRows: "100",
        pageNo: String(pageNo),
      });
      all.push(...items);
      if (pageNo * 100 >= totalCount || items.length === 0) break;
    }
  }
  const seen = new Set<string>();
  const merged = all
    .filter((r) => (seen.has(r.contentid) ? false : (seen.add(r.contentid), true)))
    .sort((a, b) => (b.modifiedtime ?? "").localeCompare(a.modifiedtime ?? ""));
  const totalPages = Math.max(1, Math.ceil(merged.length / PLACE_PAGE_SIZE));
  return {
    items: merged.slice((page - 1) * PLACE_PAGE_SIZE, page * PLACE_PAGE_SIZE).map((r, i) => toPlace(r, i)),
    total: merged.length,
    page,
    totalPages,
  };
}

/** 카테고리별 건수 (전국, 대표이미지 있는 항목 기준). 랜딩 페이지 표시용 */
export async function getCategoryCounts(): Promise<Record<string, number>> {
  "use cache";
  cacheLife("tour");
  const key = getKey();
  if (!key) return {};
  const entries = await Promise.all(
    EXPERIENCE_CATEGORIES.map(async (c) => {
      const counts = await Promise.all(
        c.specs.map((s) => callApi<RawPlace>(key, "areaBasedList2", { ...s, arrange: "Q", numOfRows: "1", pageNo: "1" }).then((r) => r.totalCount)),
      );
      return [c.slug, counts.reduce((a, b) => a + b, 0)] as const;
    }),
  );
  return Object.fromEntries(entries);
}

/* ───────────────────────── 장소 상세 ───────────────────────── */

export type PlaceDetail = Place & {
  address: string;
  tel?: string;
  homepage?: string;
  overview?: string;
  info: { label: string; value: string }[];
  images: FestivalImage[];
};

/**
 * 소개정보(detailIntro2)는 관광타입마다 필드 이름이 다름 (예: usetime / usetimeculture / usetimeleports).
 * 접두어로 묶어 같은 항목은 같은 이름으로 보여줌. 위에서부터 표시 순서.
 */
const INTRO_FIELDS: [RegExp, string][] = [
  [/^usetime/, "이용 시간"],
  [/^opentime/, "영업 시간"],
  [/^restdate/, "쉬는 날"],
  [/^openperiod/, "운영 기간"],
  [/^usefee/, "이용 요금"],
  [/^checkintime$/, "체크인"],
  [/^checkouttime$/, "체크아웃"],
  [/^roomcount$/, "객실 수"],
  [/^subfacility$/, "부대시설"],
  [/^expguide$/, "체험 안내"],
  [/^expagerange/, "체험 가능 연령"],
  [/^spendtime/, "소요 시간"],
  [/^parking/, "주차"],
  [/^chkbabycarriage/, "유모차 대여"],
  [/^chkpet/, "반려동물 동반"],
  [/^infocenter/, "문의"],
];

export async function getPlaceDetail(id: string): Promise<PlaceDetail | null> {
  "use cache";

  const key = getKey();
  if (!key || !/^\d+$/.test(id)) {
    cacheLife("minutes");
    return null;
  }

  const common = await callApi<RawPlace & { addr2?: string; tel?: string; homepage?: string; overview?: string; cpyrhtDivCd?: string }>(
    key, "detailCommon2", { contentId: id },
  );
  const c = common.items[0];
  if (!c) {
    cacheLife("tour");
    return null;
  }

  const [intro, images] = await Promise.all([
    callApi<Record<string, string>>(key, "detailIntro2", { contentId: id, contentTypeId: c.contenttypeid }),
    callApi<{ originimgurl?: string; smallimageurl?: string; cpyrhtDivCd?: string }>(key, "detailImage2", { contentId: id, imageYN: "Y" }),
  ]);

  const introItem = intro.items[0] ?? {};
  const info: { label: string; value: string }[] = [];
  for (const [re, label] of INTRO_FIELDS) {
    if (info.some((x) => x.label === label)) continue;
    const k = Object.keys(introItem).find((key) => re.test(key));
    const v = k ? cleanText(introItem[k]) : undefined;
    if (v) info.push({ label, value: v });
  }
  const reservation = pickUrl(introItem.reservationurl);

  const gallery: FestivalImage[] = [];
  const add = (url?: string, thumb?: string, code?: string) => {
    const u = https(url);
    if (u && !gallery.some((g) => g.url === u)) gallery.push({ url: u, thumb: https(thumb) ?? u, license: licenseLabel(code) });
  };
  add(c.firstimage, c.firstimage2, c.cpyrhtDivCd);
  for (const img of images.items) add(img.originimgurl, img.smallimageurl, img.cpyrhtDivCd);

  cacheLife("tour");
  return {
    ...toPlace(c, 0),
    address: [c.addr1, c.addr2].filter(Boolean).join(" "),
    tel: cleanText(c.tel),
    homepage: pickUrl(c.homepage) ?? reservation,
    overview: cleanText(c.overview),
    info,
    images: gallery,
  };
}

/* ───────────────────────── 로컬 여행 ───────────────────────── */

/** 지역(시·도, 선택적으로 시·군·구 여러 개) + 관광타입별 장소 몇 곳. 실패하면 빈 목록 */
export async function getLocalSpots(region: string, signgu: string[] | undefined, contentTypeId: string, count = 8): Promise<{ items: Place[]; total: number }> {
  "use cache";
  const key = getKey();
  const code = REGION_LDONG[region];
  if (!key || !code) {
    cacheLife("minutes");
    return { items: [], total: 0 };
  }
  try {
    const base = { contentTypeId, lDongRegnCd: code, arrange: "Q", numOfRows: String(count), pageNo: "1" };
    const results = await Promise.all(
      (signgu?.length ? signgu : [undefined]).map((s) => callApi<RawPlace>(key, "areaBasedList2", s ? { ...base, lDongSignguCd: s } : base)),
    );
    const merged = results
      .flatMap((r) => r.items)
      .sort((a, b) => (b.modifiedtime ?? "").localeCompare(a.modifiedtime ?? ""))
      .slice(0, count);
    cacheLife("tour");
    return { items: merged.map((r, i) => toPlace(r, i)), total: results.reduce((n, r) => n + r.totalCount, 0) };
  } catch (e) {
    console.error("[tourapi]", e instanceof Error ? e.message : e);
    if (process.env.NODE_ENV === "production") throw e; // 실제 사이트: 예전 데이터 유지
    cacheLife("minutes");
    return { items: [], total: 0 };
  }
}

/* ───────────────────────── 검색 ───────────────────────── */

/** 키워드로 관광정보 검색 (지난 축제 포함 전체 관광타입). 대표이미지 있는 항목 우선 */
export async function searchPlaces(keyword: string, page: number): Promise<PlacePage> {
  "use cache";
  const key = getKey();
  if (!key) {
    cacheLife("minutes");
    return { items: [], total: 0, page, totalPages: 1 };
  }
  try {
    const { items, totalCount } = await callApi<RawPlace>(key, "searchKeyword2", {
      keyword,
      arrange: "Q",
      numOfRows: String(PLACE_PAGE_SIZE),
      pageNo: String(page),
    });
    cacheLife("tour");
    return {
      items: items.map((r, i) => toPlace(r, i)),
      total: totalCount,
      page,
      totalPages: Math.max(1, Math.ceil(totalCount / PLACE_PAGE_SIZE)),
    };
  } catch (e) {
    console.error("[tourapi]", e instanceof Error ? e.message : e);
    cacheLife("minutes");
    return { items: [], total: 0, page, totalPages: 1 };
  }
}
