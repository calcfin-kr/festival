import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import NoticeForm from "../_admin/NoticeForm";

export const metadata: Metadata = { title: "공지 쓰기", robots: { index: false } };

/** 운영자용 — 개발 서버에서만 열림. 저장하면 src/data/notices.json에 추가됨 */
export default function NoticeWritePage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <main className="flex-1">
      <PageHeader title="공지 쓰기" crumbs={[{ label: "공지사항", href: "/notice" }]} />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <p className="mb-6 rounded-lg bg-amber-100 px-4 py-2 text-xs text-amber-900">
          운영자 전용 페이지예요. 개발 서버에서만 열리고, 올린 글은 src/data/notices.json에 저장돼요. 배포한 사이트에는 다시 배포하면 반영돼요.
        </p>
        <NoticeForm />
      </div>
    </main>
  );
}
