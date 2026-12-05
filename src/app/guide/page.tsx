import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { GUIDES } from "@/data/guides";

export const metadata: Metadata = {
  title: "여행 가이드",
  description: "계절별 축제 즐기는 법, 아이와 축제 가기, 출발 전 체크리스트까지 축제로가 직접 정리한 축제 여행 가이드.",
};

export default function GuideListPage() {
  return (
    <main className="flex-1">
      <PageHeader
        title="여행 가이드"
        sub="축제를 더 즐겁게 다녀오는 방법을 축제로가 직접 정리했어요"
        crumbs={[{ label: "여행 가이드", href: "/guide" }]}
      />
      <section className="mx-auto max-w-6xl px-4 py-8">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guide/${g.slug}`}
                className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span aria-hidden className="text-3xl">{g.emoji}</span>
                <h2 className="mt-3 text-lg font-bold text-ink">{g.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{g.summary}</p>
                <time dateTime={g.date} className="mt-4 text-xs text-muted">{g.date.replaceAll("-", ".")}</time>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
