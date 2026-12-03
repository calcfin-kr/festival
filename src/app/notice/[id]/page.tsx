import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import { findNotice, NOTICES } from "@/data/notices";
import DeleteNoticeButton from "../_admin/DeleteNoticeButton";

export function generateStaticParams() {
  return NOTICES.map((n) => ({ id: n.id }));
}

export async function generateMetadata({ params }: PageProps<"/notice/[id]">): Promise<Metadata> {
  "use cache";
  const { id } = await params;
  const n = findNotice(id);
  return { title: n ? `${n.title} · 공지사항` : "공지사항" };
}

export default function NoticePage({ params }: PageProps<"/notice/[id]">) {
  return (
    <main className="flex-1">
      <PageHeader title="공지사항" crumbs={[{ label: "공지사항", href: "/notice" }]} />
      <Suspense fallback={<div className="mx-auto h-64 max-w-3xl animate-pulse px-4 py-8" />}>
        <NoticeBody params={params} />
      </Suspense>
    </main>
  );
}

async function NoticeBody({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = findNotice(id);
  if (!n) notFound();

  // NOTICES는 최신 글이 위 → 목록상 앞 글이 "다음 글"
  const i = NOTICES.indexOf(n);
  const newer = NOTICES[i - 1];
  const older = NOTICES[i + 1];

  return (
    <article className="mx-auto max-w-3xl px-4 py-8">
      <header className="border-b border-line pb-4">
        <h2 className="text-xl font-bold text-ink md:text-2xl">{n.title}</h2>
        <time dateTime={n.date} className="mt-2 block text-sm text-muted">{n.date.replaceAll("-", ".")}</time>
        {/* 운영자용 — 개발 서버에서만 보임 */}
        {process.env.NODE_ENV === "development" && (
          <div className="mt-3 flex gap-2">
            <Link href={`/notice/${n.id}/edit`} className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink hover:bg-soft">수정</Link>
            <DeleteNoticeButton id={n.id} title={n.title} />
          </div>
        )}
      </header>
      <div className="space-y-4 py-6 leading-relaxed text-ink/90">
        {n.body.split(/\n{2,}/).map((p, k) => (
          <p key={k} className="whitespace-pre-line">{p}</p>
        ))}
      </div>
      <nav aria-label="다른 공지" className="divide-y divide-line border-y border-line text-sm">
        {newer && <Link href={`/notice/${newer.id}`} className="flex gap-3 px-2 py-3 hover:bg-soft"><span className="shrink-0 text-muted">다음 글</span><span className="truncate text-ink">{newer.title}</span></Link>}
        {older && <Link href={`/notice/${older.id}`} className="flex gap-3 px-2 py-3 hover:bg-soft"><span className="shrink-0 text-muted">이전 글</span><span className="truncate text-ink">{older.title}</span></Link>}
      </nav>
      <div className="mt-6 text-center">
        <Link href="/notice" className="inline-block rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-soft">목록으로</Link>
      </div>
    </article>
  );
}
