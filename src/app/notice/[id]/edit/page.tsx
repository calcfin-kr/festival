import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import { findNotice } from "@/data/notices";
import DeleteNoticeButton from "../../_admin/DeleteNoticeButton";
import NoticeForm from "../../_admin/NoticeForm";

export const metadata: Metadata = { title: "공지 수정", robots: { index: false } };

/** 운영자용 — 개발 서버에서만 열림. 저장하면 src/data/notices.json이 바뀜 */
export default function NoticeEditPage({ params }: PageProps<"/notice/[id]/edit">) {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <main className="flex-1">
      <PageHeader title="공지 수정" crumbs={[{ label: "공지사항", href: "/notice" }]} />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-2xl bg-soft" />}>
          <EditView params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function EditView({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const n = findNotice(id);
  if (!n) notFound();
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-amber-100 px-4 py-2 text-xs text-amber-900">
        <span>{n.id}번 공지를 고치고 있어요. 저장하면 src/data/notices.json에 반영되고, 배포한 사이트에는 다시 배포하면 반영돼요.</span>
        <DeleteNoticeButton id={n.id} title={n.title} />
      </div>
      <NoticeForm key={n.id} notice={n} />
    </>
  );
}
