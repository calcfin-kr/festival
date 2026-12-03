"use client";

import Link from "next/link";

// Next 16: retry()는 데이터를 다시 받아와 렌더링함 (reset()은 다시 받아오지 않음)
export default function FestivalError({ retry }: { error: Error; retry: () => void }) {
  return (
    <main className="mx-auto flex max-w-6xl flex-1 flex-col items-center px-4 py-24 text-center">
      <p className="text-5xl">⚠️</p>
      <h1 className="mt-4 text-xl font-bold text-ink">축제 정보를 불러오지 못했어요</h1>
      <p className="mt-2 text-sm text-muted">잠시 후 다시 시도해 주세요.</p>
      <div className="mt-6 flex gap-2">
        <button onClick={() => retry()} className="rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white">다시 시도</button>
        <Link href="/festival" className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink">목록으로</Link>
      </div>
    </main>
  );
}
