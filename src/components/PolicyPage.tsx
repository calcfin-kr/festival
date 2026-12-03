import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import PageHeader from "./PageHeader";

const POLICIES = [
  { href: "/terms", label: "서비스 이용약관" },
  { href: "/privacy", label: "개인정보 처리방침" },
  { href: "/copyright", label: "저작권정책" },
];

export type PolicySection = { title: string; body: ReactNode };

/** 약관·방침 공통 레이아웃: 문서 탭 + 목차 + 조항 */
export default function PolicyPage({ title, current, intro, sections }: { title: string; current: string; intro?: ReactNode; sections: PolicySection[] }) {
  return (
    <main className="flex-1">
      <PageHeader title={title} sub={`시행일 ${SITE.policyDate.replaceAll("-", ".")}`} />
      <div className="mx-auto max-w-3xl px-4 py-8">
        <nav aria-label="약관·정책" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {POLICIES.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              aria-current={p.href === current ? "page" : undefined}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${p.href === current ? "bg-ink text-surface" : "bg-soft text-ink hover:bg-line"}`}
            >
              {p.label}
            </Link>
          ))}
        </nav>

        {process.env.NODE_ENV !== "production" && (
          <p className="mt-6 rounded-xl bg-amber-100 px-4 py-3 text-xs leading-relaxed text-amber-900">
            개발 모드 안내: 이 문서는 초안입니다. 운영자 정보(src/lib/site.ts)를 채우고, 실제 운영 방식에 맞는지 법률 검토를 받은 뒤 공개하세요.
          </p>
        )}

        {intro && <div className="mt-6 text-sm leading-relaxed text-ink/90">{intro}</div>}

        <ol className="mt-6 space-y-1 rounded-2xl bg-soft p-4 text-sm">
          {sections.map((s, i) => (
            <li key={s.title}><a href={`#s${i + 1}`} className="text-ink hover:text-brand">{i + 1}. {s.title}</a></li>
          ))}
        </ol>

        <div className="mt-8 space-y-8">
          {sections.map((s, i) => (
            <section key={s.title} id={`s${i + 1}`} className="scroll-mt-40">
              <h2 className="text-lg font-bold text-ink">{i + 1}. {s.title}</h2>
              <div className="mt-2 space-y-2 text-sm leading-relaxed text-ink/90 [&_li]:ml-5 [&_li]:list-disc">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

/** 비어 있는 운영 정보 표시 */
export const orTbd = (v: string) => v || "(준비 중)";
