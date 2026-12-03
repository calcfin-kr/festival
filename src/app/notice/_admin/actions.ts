"use server";

// 공지 쓰기·수정·삭제 — 개발 서버에서만 동작 (배포된 사이트에서는 파일을 고칠 수 없음)
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { redirect } from "next/navigation";
import type { Notice } from "@/data/notices";

export type NoticeValues = { title: string; date: string; pinned: boolean; body: string };
export type WriteState = { error?: string; values?: NoticeValues };

const FILE = path.join(process.cwd(), "src", "data", "notices.json");
const DEV_ONLY = "공지 관리는 개발 서버(npm run dev)에서만 할 수 있어요.";

const isDev = () => process.env.NODE_ENV === "development";
const load = async () => JSON.parse(await readFile(FILE, "utf8")) as Notice[];
const save = (list: Notice[]) => writeFile(FILE, JSON.stringify(list, null, 2) + "\n", "utf8");

/** 폼 값 검사 → 저장할 값 또는 오류 */
function parse(formData: FormData): { ok: Omit<Notice, "id"> } | { error: string; values: NoticeValues } {
  const title = String(formData.get("title") ?? "").trim();
  const body = String(formData.get("body") ?? "").replace(/\r\n/g, "\n").trim();
  const pinned = formData.get("pinned") === "on";
  let date = String(formData.get("date") ?? "").trim();
  const values = { title, date, pinned, body };

  if (!title) return { error: "제목을 입력해 주세요.", values };
  if (title.length > 100) return { error: "제목은 100자 이내로 써 주세요.", values };
  if (!body) return { error: "내용을 입력해 주세요.", values };
  if (!date) date = new Date(Date.now() + 9 * 3600_000).toISOString().slice(0, 10); // 오늘(KST)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return { error: "날짜 형식이 올바르지 않아요.", values };

  return { ok: { title, date, ...(pinned ? { pinned: true } : {}), body } };
}

export async function createNotice(_prev: WriteState, formData: FormData): Promise<WriteState> {
  if (!isDev()) return { error: DEV_ONLY };
  const r = parse(formData);
  if ("error" in r) return r;

  const list = await load();
  const id = String(Math.max(0, ...list.map((n) => Number(n.id) || 0)) + 1);
  await save([{ id, ...r.ok }, ...list]);
  redirect(`/notice/${id}`);
}

/** 수정 — 글 번호와 목록 순서는 그대로 */
export async function updateNotice(id: string, _prev: WriteState, formData: FormData): Promise<WriteState> {
  if (!isDev()) return { error: DEV_ONLY };
  const r = parse(formData);
  if ("error" in r) return r;

  const list = await load();
  const i = list.findIndex((n) => n.id === id);
  if (i < 0) return { error: "이미 삭제된 공지예요.", values: { ...r.ok, pinned: !!r.ok.pinned } };
  list[i] = { id, ...r.ok };
  await save(list);
  redirect(`/notice/${id}`);
}

export async function deleteNotice(id: string): Promise<void> {
  if (!isDev()) throw new Error(DEV_ONLY);
  const list = await load();
  await save(list.filter((n) => n.id !== id));
  redirect("/notice");
}
