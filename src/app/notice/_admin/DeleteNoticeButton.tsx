"use client";

import { useTransition } from "react";
import { deleteNotice } from "./actions";

/** small: 목록 줄 안에 넣는 작은 버튼 */
export default function DeleteNoticeButton({ id, title, small = false }: { id: string; title: string; small?: boolean }) {
  const [pending, start] = useTransition();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => {
        if (!confirm(`"${title}" 공지를 삭제할까요?\n삭제하면 되돌릴 수 없어요.`)) return;
        start(() => deleteNotice(id));
      }}
      className={`rounded-full border border-red-200 font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60 ${small ? "px-3 py-1 text-xs" : "px-4 py-2 text-sm"}`}
    >
      {pending ? "삭제 중…" : "삭제"}
    </button>
  );
}
