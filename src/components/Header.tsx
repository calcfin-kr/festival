"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV, SITE } from "@/lib/site";

const UTIL_LINKS = [
  { href: "/about", label: "축제로 소개" },
  { href: "/guide", label: "여행 가이드" },
  { href: "/notice", label: "공지사항" },
  { href: "/contact", label: "문의하기" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur">
      {/* 유틸바 */}
      <div className="hidden border-b border-line md:block">
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-between px-4 text-xs text-muted">
          <nav className="flex gap-4">
            {UTIL_LINKS.map((l) => <Link key={l.href} href={l.href} className="hover:text-ink">{l.label}</Link>)}
          </nav>
        </div>
      </div>

      {/* 로고 + 검색 */}
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-lg text-white">🎪</span>
          <span className="text-xl font-extrabold tracking-tight text-ink">{SITE.name}</span>
        </Link>

        <form action="/search" className="ml-auto hidden flex-1 max-w-sm md:block" role="search">
          <label className="relative block">
            <span className="sr-only">검색</span>
            <input
              name="q"
              type="search"
              placeholder="축제, 지역, 체험을 검색해 보세요"
              className="h-10 w-full rounded-full border border-line bg-soft pl-4 pr-10 text-sm outline-none focus:border-brand focus:bg-surface"
            />
            <button type="submit" aria-label="검색" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-brand">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
            </button>
          </label>
        </form>

        <button
          className="ml-auto grid h-10 w-10 place-items-center rounded-lg text-ink md:hidden"
          aria-label="메뉴 열기"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {/* 메인 메뉴 */}
      <nav className="hidden border-t border-line md:block">
        <ul className="mx-auto grid max-w-6xl grid-cols-4 px-4">
          {NAV.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="block py-3 text-center text-[15px] font-semibold text-ink hover:text-brand"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* 모바일 메뉴 */}
      {open && (
        <div className="border-t border-line bg-surface md:hidden">
          <form action="/search" className="px-4 pt-3" role="search">
            <input
              name="q"
              type="search"
              placeholder="검색어를 입력하세요"
              className="h-10 w-full rounded-full border border-line bg-soft px-4 text-sm outline-none focus:border-brand"
            />
          </form>
          <ul className="grid grid-cols-2 gap-2 p-4">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="block rounded-lg bg-soft px-3 py-3 text-sm font-semibold text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <nav aria-label="기타 메뉴" className="flex flex-wrap gap-x-4 gap-y-2 border-t border-line px-4 py-3 text-xs text-muted">
            {UTIL_LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="hover:text-ink">{l.label}</Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
