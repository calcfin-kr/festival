"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { heroSlides } from "@/data/home";
import PhotoFill from "./PhotoFill";

export default function HeroSlider() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = heroSlides.length;
  const touchX = useRef(0);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <section
      className="relative overflow-hidden"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 40) setIdx((i) => (i + (dx < 0 ? 1 : -1) + n) % n);
      }}
    >
      <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${idx * 100}%)` }}>
        {heroSlides.map((s, i) => (
          <Link
            key={s.id}
            href={s.href}
            aria-hidden={i !== idx}
            tabIndex={i === idx ? 0 : -1}
            className="group relative block h-[320px] w-full shrink-0 overflow-hidden bg-ink md:h-[420px]"
          >
            <PhotoFill photo={s.photo} priority={i === 0} overlay="bg-gradient-to-r from-black/75 via-black/45 to-black/5" />
            <div className="relative mx-auto flex h-full max-w-6xl items-center px-6 md:px-16">
              <div className="max-w-lg text-white">
                <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">{s.eyebrow}</span>
                <h2 className="mt-4 text-3xl font-extrabold leading-tight md:text-5xl">{s.title}</h2>
                <p className="mt-3 text-sm text-white/85 md:text-base">{s.desc}</p>
                <p className="mt-4 text-sm font-semibold">📅 {s.period}</p>
                <span className="mt-5 inline-flex items-center gap-1 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-ink shadow-lg transition group-hover:gap-2">
                  {s.cta} <span aria-hidden>→</span>
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <button
        aria-label="이전 슬라이드"
        onClick={() => setIdx((i) => (i - 1 + n) % n)}
        className="absolute left-3 top-1/2 hidden md:grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/25 text-white hover:bg-black/40"
      >‹</button>
      <button
        aria-label="다음 슬라이드"
        onClick={() => setIdx((i) => (i + 1) % n)}
        className="absolute right-3 top-1/2 hidden md:grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/25 text-white hover:bg-black/40"
      >›</button>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {heroSlides.map((s, i) => (
          <button
            key={s.id}
            aria-label={`${i + 1}번 슬라이드`}
            onClick={() => setIdx(i)}
            className={`h-2 rounded-full transition-all ${i === idx ? "w-6 bg-white" : "w-2 bg-white/50"}`}
          />
        ))}
      </div>
    </section>
  );
}
