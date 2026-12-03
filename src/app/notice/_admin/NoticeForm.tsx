"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import type { Notice } from "@/data/notices";
import { createNotice, updateNotice, type WriteState } from "./actions";

const field = "w-full rounded-xl border border-line bg-surface px-4 py-3 text-ink outline-none focus:border-brand";

/** notice를 넘기면 수정, 없으면 새 글 */
export default function NoticeForm({ notice }: { notice?: Notice }) {
  const [state, action, pending] = useActionState<WriteState, FormData>(
    notice ? updateNotice.bind(null, notice.id) : createNotice,
    notice ? { values: { title: notice.title, date: notice.date, pinned: !!notice.pinned, body: notice.body } } : {},
  );
  const v = state.values;
  const [title, setTitle] = useState(v?.title ?? "");
  const [body, setBody] = useState(v?.body ?? "");

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <form action={action} className="space-y-5">
        <div>
          <label htmlFor="title" className="mb-1.5 block text-sm font-semibold text-ink">제목</label>
          <input id="title" name="title" required maxLength={100} defaultValue={v?.title} onChange={(e) => setTitle(e.target.value)} className={field} />
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <div>
            <label htmlFor="date" className="mb-1.5 block text-sm font-semibold text-ink">게시일</label>
            <input id="date" name="date" type="date" defaultValue={v?.date} className={field} aria-describedby="date-help" />
            <p id="date-help" className="mt-1 text-xs text-muted">비워 두면 오늘 날짜로 올라가요.</p>
          </div>
          <label className="mb-6 flex items-center gap-2 text-sm font-semibold text-ink">
            <input type="checkbox" name="pinned" defaultChecked={v?.pinned} className="h-4 w-4 accent-[var(--brand)]" />
            중요 공지 (목록 맨 위에 고정)
          </label>
        </div>

        <div>
          <label htmlFor="body" className="mb-1.5 block text-sm font-semibold text-ink">내용</label>
          <textarea id="body" name="body" required rows={12} defaultValue={v?.body} onChange={(e) => setBody(e.target.value)} className={`${field} leading-relaxed`} aria-describedby="body-help" />
          <p id="body-help" className="mt-1 text-xs text-muted">빈 줄을 넣으면 문단이 나뉘어요.</p>
        </div>

        {state.error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700">{state.error}</p>}

        <div className="flex gap-2">
          <button type="submit" disabled={pending} className="rounded-full bg-brand px-6 py-2.5 text-sm font-bold text-white transition hover:bg-brand-dark disabled:opacity-60">
            {pending ? "저장하는 중…" : notice ? "수정 저장" : "공지 올리기"}
          </button>
          <Link href={notice ? `/notice/${notice.id}` : "/notice"} className="rounded-full border border-line px-6 py-2.5 text-sm font-semibold text-ink hover:bg-soft">취소</Link>
        </div>
      </form>

      <section aria-label="미리보기" className="rounded-2xl border border-dashed border-line p-5">
        <p className="mb-3 text-xs font-semibold text-muted">미리보기</p>
        <h2 className="border-b border-line pb-3 text-xl font-bold text-ink">{title || "제목"}</h2>
        <div className="space-y-4 pt-4 leading-relaxed text-ink/90">
          {(body.trim() || "내용이 여기에 보여요.").split(/\n{2,}/).map((p, k) => (
            <p key={k} className="whitespace-pre-line">{p}</p>
          ))}
        </div>
      </section>
    </div>
  );
}
