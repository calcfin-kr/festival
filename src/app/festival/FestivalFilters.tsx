"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { StatusFilter } from "./FestivalResults";

export type MonthOption = { value: string; label: string };

const STATUSES: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "ongoing", label: "진행중" },
  { value: "upcoming", label: "예정" },
];

export default function FestivalFilters({
  regions,
  months,
  region,
  month,
  status,
}: {
  regions: string[];
  months: MonthOption[];
  region: string;
  month: string;
  status: StatusFilter;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  // 필터를 바꾸면 1페이지부터 다시
  const go = (next: Partial<{ region: string; month: string; status: StatusFilter }>) => {
    const v = { region, month, status, ...next };
    const q = new URLSearchParams();
    if (v.region) q.set("region", v.region);
    if (v.month) q.set("month", v.month);
    if (v.status !== "all") q.set("status", v.status);
    const s = q.toString();
    startTransition(() => router.push(s ? `/festival?${s}` : "/festival", { scroll: false }));
  };

  const selectCls =
    "h-10 w-full rounded-full border border-line bg-surface px-4 text-sm text-ink outline-none focus:border-brand sm:w-44";

  return (
    <div className={`mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between ${pending ? "opacity-60" : ""}`}>
      <div className="grid grid-cols-2 gap-2 sm:flex">
        <select aria-label="지역 선택" value={region} onChange={(e) => go({ region: e.target.value })} className={selectCls}>
          <option value="">전국</option>
          {regions.map((r) => <option key={r} value={r}>{r}</option>)}
        </select>
        <select aria-label="월 선택" value={month} onChange={(e) => go({ month: e.target.value })} className={selectCls}>
          <option value="">전체 기간</option>
          {months.map((m) => <option key={m.value} value={m.value}>{m.label}</option>)}
        </select>
      </div>

      <div role="radiogroup" aria-label="진행 상태" className="flex gap-1 rounded-full bg-soft p-1">
        {STATUSES.map((s) => (
          <button
            key={s.value}
            role="radio"
            aria-checked={status === s.value}
            onClick={() => go({ status: s.value })}
            className={`flex-1 rounded-full px-4 py-1.5 text-sm font-semibold transition sm:flex-none ${
              status === s.value ? "bg-surface text-brand shadow-sm" : "text-muted hover:text-ink"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
