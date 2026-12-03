"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { REGION_ORDER } from "@/lib/regions";

/** 지역을 바꾸면 같은 카테고리의 1페이지로 이동 */
export default function RegionSelect({ basePath, value }: { basePath: string; value: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <select
      aria-label="지역 선택"
      value={value}
      disabled={pending}
      onChange={(e) => {
        const v = e.target.value;
        startTransition(() => router.push(v ? `${basePath}?region=${encodeURIComponent(v)}` : basePath, { scroll: false }));
      }}
      className={`h-10 w-full rounded-full border border-line bg-surface px-4 text-sm text-ink outline-none focus:border-brand sm:w-44 ${pending ? "opacity-60" : ""}`}
    >
      <option value="">전국</option>
      {REGION_ORDER.map((r) => <option key={r} value={r}>{r}</option>)}
    </select>
  );
}
