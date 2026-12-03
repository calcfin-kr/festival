import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { NOTICES } from "@/data/notices";
import DeleteNoticeButton from "./_admin/DeleteNoticeButton";

export const metadata: Metadata = { title: "공지사항", description: "축제로 서비스 공지사항" };

const sorted = [...NOTICES].sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.date.localeCompare(a.date));

export default function NoticeListPage() {
  const admin = process.env.NODE_ENV === "development"; // 운영자용 버튼은 개발 서버에서만
  return (
    <main className="flex-1">
      <PageHeader title="공지사항" sub="축제로의 새 소식과 안내를 전해 드려요." />
      <div className="mx-auto max-w-3xl px-4 py-8">
        {/* 운영자용 — 개발 서버에서만 보임 */}
        {admin && (
          <div className="mb-4 flex justify-end">
            <Link href="/notice/write" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-surface hover:opacity-90">글쓰기</Link>
          </div>
        )}
        <ul className="divide-y divide-line border-y border-line">
          {sorted.map((n) => (
            <li key={n.id} className="flex items-center gap-2 transition hover:bg-soft">
              <Link href={`/notice/${n.id}`} className="flex min-w-0 flex-1 items-center gap-3 px-2 py-4">
                {n.pinned && <span className="shrink-0 rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white">중요</span>}
                <span className="min-w-0 flex-1 truncate font-semibold text-ink">{n.title}</span>
                <time dateTime={n.date} className="shrink-0 text-xs text-muted">{n.date.replaceAll("-", ".")}</time>
              </Link>
              {admin && (
                <span className="flex shrink-0 gap-1.5 pr-2">
                  <Link href={`/notice/${n.id}/edit`} className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-ink hover:bg-surface">수정</Link>
                  <DeleteNoticeButton id={n.id} title={n.title} small />
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
