import Link from "next/link";
import FestivalCard from "@/components/FestivalCard";
import Pagination from "@/components/Pagination";
import RegionFestivalStatus from "@/components/RegionFestivalStatus";
import { REGION_ORDER, regionsIn } from "@/lib/regions";
import { getFestivalsSafe } from "@/lib/tourapi";
import FestivalFilters, { type MonthOption } from "./FestivalFilters";

const PAGE_SIZE = 16;
export type StatusFilter = "all" | "ongoing" | "upcoming";

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

/** 기준 월부터 12개월 (YYYY-MM) */
function monthOptions(today: string): MonthOption[] {
  const [y, m] = today.split("-").map(Number);
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date(Date.UTC(y, m - 1 + i, 1));
    const value = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
    const label = d.getUTCFullYear() === y ? `${d.getUTCMonth() + 1}월` : `${d.getUTCFullYear()}년 ${d.getUTCMonth() + 1}월`;
    return { value, label };
  });
}

function lastDayOf(month: string) {
  const [y, m] = month.split("-").map(Number);
  return `${month}-${String(new Date(Date.UTC(y, m, 0)).getUTCDate()).padStart(2, "0")}`;
}

export default async function FestivalResults({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const feed = await getFestivalsSafe();
  const { today } = feed;

  const months = monthOptions(today);
  // 알려진 시·도면 데이터에 없어도 그대로 유지(빈 결과 안내), 모르는 값은 무시
  const region = REGION_ORDER.includes(one(sp.region)) ? one(sp.region) : "";
  const inData = regionsIn(feed.items);
  const regions = region && !inData.includes(region) ? REGION_ORDER.filter((r) => r === region || inData.includes(r)) : inData;
  const month = months.some((m) => m.value === one(sp.month)) ? one(sp.month) : "";
  const statusRaw = one(sp.status);
  const status: StatusFilter = statusRaw === "ongoing" || statusRaw === "upcoming" ? statusRaw : "all";

  let list = feed.items; // 기본 정렬: 시작 전(개막 임박순) → 진행 중(곧 끝나는 순)
  if (region) list = list.filter((f) => f.region === region);
  if (month) {
    const from = `${month}-01`;
    const to = lastDayOf(month);
    list = list.filter((f) => f.start <= to && f.end >= from); // 그 달에 하루라도 열리는 축제
  }
  if (status === "ongoing") list = list.filter((f) => f.start <= today);
  if (status === "upcoming") list = list.filter((f) => f.start > today);

  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const page = Math.min(totalPages, Math.max(1, Number.parseInt(one(sp.page), 10) || 1));
  const pageItems = list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const hrefFor = (p: number) => {
    const q = new URLSearchParams();
    if (region) q.set("region", region);
    if (month) q.set("month", month);
    if (status !== "all") q.set("status", status);
    if (p > 1) q.set("page", String(p));
    const s = q.toString();
    return s ? `/festival?${s}` : "/festival";
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      {feed.source === "mock" && process.env.NODE_ENV !== "production" && (
        <p className="mb-4 rounded-lg bg-amber-100 px-4 py-2 text-xs text-amber-900">
          개발 모드 안내: TourAPI 데이터를 불러오지 못해 임시 데이터를 보여주고 있어요 ({feed.error})
        </p>
      )}

      <section aria-labelledby="region-status" className="mb-10">
        <h2 id="region-status" className="mb-4 text-xl font-bold text-ink md:text-2xl">한눈에 보는 시·도별 축제</h2>
        <RegionFestivalStatus items={feed.items} today={today} selected={region} />
      </section>

      <FestivalFilters regions={regions} months={months} region={region} month={month} status={status} />

      <p className="mb-4 text-sm text-muted">
        총 <strong className="text-ink">{list.length}</strong>건
        {list.length > 0 && ` · ${page}/${totalPages} 페이지`}
      </p>

      {pageItems.length ? (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
          {pageItems.map((f) => (
            <li key={f.id}>
              <FestivalCard f={f} layout="grid" />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl bg-soft py-16 text-center">
          <p className="text-3xl">🔍</p>
          <p className="mt-3 text-sm text-muted">
            {feed.source === "unavailable"
              ? "지금 한국관광공사 축제 정보를 불러오지 못하고 있어요. 잠시 후 다시 확인해 주세요."
              : "조건에 맞는 축제가 없어요. 지역이나 월을 바꿔 보세요."}
          </p>
          <Link href="/festival" className="mt-4 inline-block rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white">
            필터 초기화
          </Link>
        </div>
      )}

      {totalPages > 1 && <Pagination page={page} totalPages={totalPages} hrefFor={hrefFor} />}

      <p className="mt-10 text-xs text-muted">축제 정보 출처: 한국관광공사 TourAPI · 일정은 주최 측 사정으로 바뀔 수 있어요.</p>
    </div>
  );
}
