"use client";

import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};
const todayString = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

function getStatus(today: string, start: string, end: string) {
  if (today < start) {
    const days = Math.round((Date.parse(start) - Date.parse(today)) / 86_400_000);
    return { label: days <= 30 ? `D-${days}` : "예정", cls: "bg-sky-100 text-sky-700" };
  }
  if (today > end) return { label: "종료", cls: "bg-zinc-200 text-zinc-600" };
  return { label: "진행중", cls: "bg-brand-soft text-brand" };
}

/** 진행중 / D-n / 예정 / 종료 배지. 날짜는 접속 시점 기준이라 클라이언트에서만 계산 (서버 렌더 시 숨김) */
export default function StatusBadge({ start, end, className = "" }: { start: string; end: string; className?: string }) {
  const today = useSyncExternalStore(noopSubscribe, todayString, () => null);
  if (!today || !start || !end) return null;
  const s = getStatus(today, start, end);
  return <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${s.cls} ${className}`}>{s.label}</span>;
}
