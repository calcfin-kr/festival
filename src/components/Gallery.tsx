"use client";

import Image from "next/image";
import { useState } from "react";
import type { FestivalImage } from "@/lib/tourapi";

/**
 * 공공누리 제3유형(변경금지) 사진이 많아 자르지 않고(object-contain) 원본 비율 그대로 보여줌
 */
export default function Gallery({ images, title, fallback }: { images: FestivalImage[]; title: string; fallback: string }) {
  const [idx, setIdx] = useState(0);
  const cur = images[idx];

  if (!cur) {
    return (
      <div className={`grid aspect-[4/3] place-items-center rounded-2xl bg-gradient-to-br text-7xl ${fallback}`}>🎪</div>
    );
  }

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-900">
        <Image
          key={cur.url}
          src={cur.url}
          alt={`${title} 사진 ${idx + 1}`}
          fill
          priority={idx === 0}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="object-contain"
        />
        {images.length > 1 && (
          <>
            <button
              aria-label="이전 사진"
              onClick={() => setIdx((i) => (i - 1 + images.length) % images.length)}
              className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white hover:bg-black/60"
            >‹</button>
            <button
              aria-label="다음 사진"
              onClick={() => setIdx((i) => (i + 1) % images.length)}
              className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/40 text-white hover:bg-black/60"
            >›</button>
            <span className="absolute bottom-2 right-2 rounded-full bg-black/50 px-2 py-0.5 text-xs text-white">
              {idx + 1} / {images.length}
            </span>
          </>
        )}
      </div>

      {images.length > 1 && (
        <ul className="no-scrollbar mt-3 flex gap-2 overflow-x-auto">
          {images.map((img, i) => (
            <li key={img.url} className="shrink-0">
              <button
                onClick={() => setIdx(i)}
                aria-label={`사진 ${i + 1} 보기`}
                aria-current={i === idx}
                className={`relative block h-16 w-20 overflow-hidden rounded-lg bg-zinc-900 ring-2 transition ${i === idx ? "ring-brand" : "ring-transparent opacity-70 hover:opacity-100"}`}
              >
                <Image src={img.thumb} alt="" fill sizes="80px" className="object-contain" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-2 text-xs text-muted">
        사진 출처: {cur.credit ?? "한국관광공사"}{cur.license ? ` (${cur.license})` : ""}
      </p>
    </div>
  );
}
