import Link from "next/link";
import type { ReactNode } from "react";

/** 정보성 페이지 공통 상단 (경로 + 제목) */
export default function PageHeader({ title, sub, crumbs = [] }: { title: string; sub?: ReactNode; crumbs?: { label: string; href: string }[] }) {
  return (
    <section className="border-b border-line bg-soft">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <nav aria-label="현재 위치" className="text-xs text-muted">
          <Link href="/" className="hover:text-ink">홈</Link>
          {crumbs.map((c) => (
            <span key={c.href}>
              <span className="mx-1.5">›</span>
              <Link href={c.href} className="hover:text-ink">{c.label}</Link>
            </span>
          ))}
        </nav>
        <h1 className="mt-2 text-2xl font-extrabold text-ink md:text-3xl">{title}</h1>
        {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
      </div>
    </section>
  );
}
