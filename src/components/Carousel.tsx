"use client";

import { useRef, type ReactNode } from "react";

/** 가로 스크롤 캐러셀. 터치 스와이프 + 데스크톱 화살표 버튼 */
export default function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="group relative">
      <div
        ref={ref}
        aria-label={label}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2"
      >
        {children}
      </div>
      <button
        aria-label="이전"
        onClick={() => scroll(-1)}
        className="absolute -left-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-xl text-ink shadow-md opacity-0 transition group-hover:opacity-100 md:grid"
      >‹</button>
      <button
        aria-label="다음"
        onClick={() => scroll(1)}
        className="absolute -right-4 top-1/2 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-surface text-xl text-ink shadow-md opacity-0 transition group-hover:opacity-100 md:grid"
      >›</button>
    </div>
  );
}
