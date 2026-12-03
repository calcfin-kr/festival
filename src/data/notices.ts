// 공지사항 — 글은 notices.json에 저장됩니다 (최신 글이 위).
// 개발 서버(npm run dev)에서 /notice/write 페이지로 쓰거나, notices.json을 직접 고쳐도 돼요.
// body는 빈 줄로 문단을 나눕니다.
import data from "./notices.json";

export type Notice = { id: string; title: string; date: string; pinned?: boolean; body: string };

export const NOTICES: Notice[] = data;

export const findNotice = (id: string) => NOTICES.find((n) => n.id === id);
