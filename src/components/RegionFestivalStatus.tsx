import Link from "next/link";
import type { Festival } from "@/data/home";
import { REGION_ORDER } from "@/lib/regions";

/**
 * 지역별 축제 현황 — 시·도를 대략적인 위치대로 배치한 타일 지도 + 많은 순 막대.
 * [열, 행] (4열 × 5행, 1부터)
 */
const TILE: Record<string, [col: number, row: number, span?: number]> = {
  인천: [1, 1], 서울: [2, 1], 경기: [3, 1], 강원: [4, 1],
  충남: [1, 2], 세종: [2, 2], 충북: [3, 2], 경북: [4, 2],
  전북: [1, 3], 대전: [2, 3], 대구: [3, 3], 울산: [4, 3],
  전남광주: [1, 4], 경남: [2, 4, 2], 부산: [4, 4],
  제주: [1, 5],
};

// 축제 수에 따른 색 단계 (0 → 가장 옅게)
const LEVELS = [
  "bg-soft text-muted",
  "bg-brand/15 text-ink",
  "bg-brand/35 text-ink",
  "bg-brand/60 text-white",
  "bg-brand/80 text-white",
  "bg-brand text-white",
];

type Stat = { region: string; ongoing: number; upcoming: number; total: number };

export function regionStats(items: Festival[], today: string): Stat[] {
  const map = new Map<string, Stat>(REGION_ORDER.map((r) => [r, { region: r, ongoing: 0, upcoming: 0, total: 0 }]));
  for (const f of items) {
    const s = map.get(f.region);
    if (!s) continue;
    if (f.start <= today) s.ongoing++;
    else s.upcoming++;
    s.total++;
  }
  return [...map.values()];
}

const href = (region: string, status?: string) =>
  `/festival?region=${encodeURIComponent(region)}${status ? `&status=${status}` : ""}`;

export default function RegionFestivalStatus({ items, today, selected }: { items: Festival[]; today: string; selected?: string }) {
  const stats = regionStats(items, today);
  const max = Math.max(1, ...stats.map((s) => s.total));
  const level = (n: number) => (n === 0 ? 0 : Math.min(LEVELS.length - 1, 1 + Math.floor(((n - 1) / max) * (LEVELS.length - 1))));
  const ranked = [...stats].filter((s) => s.total > 0).sort((a, b) => b.total - a.total);
  const sum = stats.reduce((a, s) => ({ ongoing: a.ongoing + s.ongoing, upcoming: a.upcoming + s.upcoming }), { ongoing: 0, upcoming: 0 });

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-10">
      {/* 타일 지도 */}
      <div>
        <ul aria-label="시·도별 축제 수" className="grid grid-cols-4 grid-rows-5 gap-1.5 sm:gap-2">
          {stats.map((s) => {
            const [col, row, span = 1] = TILE[s.region] ?? [1, 5];
            const on = selected === s.region;
            return (
              <li key={s.region} style={{ gridColumn: `${col} / span ${span}`, gridRow: row }}>
                <Link
                  href={href(s.region)}
                  aria-current={on ? "page" : undefined}
                  aria-label={`${s.region} 축제 ${s.total}건 (진행 중 ${s.ongoing}, 예정 ${s.upcoming})`}
                  className={`flex h-16 flex-col justify-between rounded-xl p-2 transition hover:-translate-y-0.5 hover:shadow-md sm:h-20 sm:p-2.5 ${LEVELS[level(s.total)]} ${on ? "ring-2 ring-ink ring-offset-2 ring-offset-surface" : ""}`}
                >
                  <span className="whitespace-nowrap text-xs font-bold sm:text-sm">{s.region}</span>
                  <span className="text-right text-lg font-extrabold leading-none sm:text-2xl">{s.total}</span>
                </Link>
              </li>
            );
          })}
          {/* 범례: 제주 오른쪽 빈칸 */}
          <li aria-hidden style={{ gridColumn: "2 / span 3", gridRow: 5 }} className="flex items-end justify-end gap-1 pb-1 text-[11px] text-muted">
            적음
            {LEVELS.slice(1).map((c) => <span key={c} className={`h-3 w-3 rounded-sm ${c.split(" ")[0]}`} />)}
            많음
          </li>
        </ul>
      </div>

      {/* 요약 + 순위 */}
      <div>
        <dl className="grid grid-cols-3 gap-2 text-center">
          <div className="rounded-xl bg-soft p-3">
            <dt className="text-xs text-muted">전체</dt>
            <dd className="mt-1 text-xl font-extrabold text-ink">{(sum.ongoing + sum.upcoming).toLocaleString()}</dd>
          </div>
          <Link href="/festival?status=ongoing" className="rounded-xl bg-brand-soft p-3 transition hover:shadow-md">
            <dt className="text-xs text-brand">진행 중</dt>
            <dd className="mt-1 text-xl font-extrabold text-brand">{sum.ongoing.toLocaleString()}</dd>
          </Link>
          <Link href="/festival?status=upcoming" className="rounded-xl bg-soft p-3 transition hover:shadow-md">
            <dt className="text-xs text-muted">개막 예정</dt>
            <dd className="mt-1 text-xl font-extrabold text-ink">{sum.upcoming.toLocaleString()}</dd>
          </Link>
        </dl>

        <ol aria-label="축제가 많은 지역 순위" className="mt-4 space-y-1.5">
          {ranked.slice(0, 8).map((s, i) => (
            <li key={s.region}>
              <Link href={href(s.region)} className="group flex items-center gap-3 rounded-lg px-1 py-1 hover:bg-soft">
                <span className="w-4 text-center text-xs font-bold text-muted">{i + 1}</span>
                <span className="w-[4.5rem] shrink-0 whitespace-nowrap text-sm font-semibold text-ink">{s.region}</span>
                <span className="flex h-2.5 flex-1 overflow-hidden rounded-full bg-soft" aria-hidden>
                  <span className="h-full bg-brand" style={{ width: `${(s.ongoing / max) * 100}%` }} />
                  <span className="h-full bg-brand/35" style={{ width: `${(s.upcoming / max) * 100}%` }} />
                </span>
                <span className="w-10 text-right text-sm font-bold text-ink">{s.total}</span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="mt-3 flex items-center gap-3 text-xs text-muted">
          <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-brand" />진행 중</span>
          <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-brand/35" />개막 예정</span>
          <span>· 지역을 누르면 축제 목록으로 이동해요</span>
        </p>
      </div>
    </div>
  );
}
