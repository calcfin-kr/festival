"use client";

import { useState } from "react";

export default function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    // 모바일 등 기본 공유 시트가 있으면 사용, 없으면 주소 복사
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // 사용자가 취소한 경우 등 — 아래 복사로 넘어가지 않고 종료
        return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.prompt("아래 주소를 복사하세요", url);
    }
  };

  return (
    <button onClick={share} className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-line px-4 py-3 text-sm font-semibold text-ink hover:bg-soft">
      {copied ? "✅ 주소 복사됨" : "🔗 공유하기"}
    </button>
  );
}
