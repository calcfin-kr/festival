import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import { findGuide, GUIDES } from "@/data/guides";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guide/[slug]">): Promise<Metadata> {
  "use cache";
  const { slug } = await params;
  const g = findGuide(slug);
  return g ? { title: g.title, description: g.summary } : { title: "여행 가이드" };
}

export default function GuidePage({ params }: PageProps<"/guide/[slug]">) {
  return (
    <main className="flex-1">
      <PageHeader title="여행 가이드" crumbs={[{ label: "여행 가이드", href: "/guide" }]} />
      <Suspense fallback={<div className="mx-auto h-96 max-w-3xl animate-pulse px-4 py-8" />}>
        <GuideBody params={params} />
      </Suspense>
    </main>
  );
}

async function GuideBody({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = findGuide(slug);
  if (!g) notFound();

  const others = GUIDES.filter((o) => o.slug !== g.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <header className="border-b border-line pb-5">
        <span aria-hidden className="text-4xl">{g.emoji}</span>
        <h2 className="mt-2 text-2xl font-extrabold leading-snug text-ink md:text-3xl">{g.title}</h2>
        <p className="mt-2 text-muted">{g.summary}</p>
        <p className="mt-3 text-xs text-muted">
          글 · 축제로 편집부 · <time dateTime={g.date}>{g.date.replaceAll("-", ".")}</time>
        </p>
      </header>

      <div className="space-y-8 py-8 leading-relaxed text-ink/90">
        {g.sections.map((s) => (
          <section key={s.heading}>
            <h3 className="text-lg font-bold text-ink md:text-xl">{s.heading}</h3>
            <div className="mt-3 space-y-3">
              {s.paragraphs.map((p, k) => <p key={k}>{p}</p>)}
            </div>
            {s.tips && (
              <ul className="mt-4 space-y-1.5 rounded-xl bg-soft p-4 text-sm">
                {s.tips.map((t) => (
                  <li key={t} className="flex gap-2"><span aria-hidden className="text-brand">✔</span><span>{t}</span></li>
                ))}
              </ul>
            )}
          </section>
        ))}
        <p className="rounded-xl border border-line p-4 text-sm text-muted">
          축제 일정과 프로그램은 해마다, 또 날씨에 따라 바뀔 수 있어요. 가기 전에 축제 상세 페이지의 주최 측 연락처로 꼭 다시 확인하세요.
        </p>
      </div>

      {g.links && (
        <nav aria-label="관련 메뉴" className="flex flex-wrap gap-2">
          {g.links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full bg-brand px-4 py-2 text-sm font-bold text-white hover:opacity-90">
              {l.label} →
            </Link>
          ))}
        </nav>
      )}

      <section className="mt-10 border-t border-line pt-6">
        <h3 className="text-base font-bold text-ink">다른 가이드</h3>
        <ul className="mt-3 divide-y divide-line text-sm">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/guide/${o.slug}`} className="flex gap-3 px-1 py-3 hover:bg-soft">
                <span aria-hidden>{o.emoji}</span><span className="text-ink">{o.title}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 text-center">
          <Link href="/guide" className="inline-block rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-soft">목록으로</Link>
        </div>
      </section>
    </article>
  );
}
