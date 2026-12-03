import Link from "next/link";

export default function FestivalNotFound() {
  return (
    <main className="mx-auto flex max-w-6xl flex-1 flex-col items-center px-4 py-24 text-center">
      <p className="text-5xl">🎪</p>
      <h1 className="mt-4 text-xl font-bold text-ink">축제 정보를 찾을 수 없어요</h1>
      <p className="mt-2 text-sm text-muted">종료되었거나 삭제된 축제일 수 있어요.</p>
      <Link href="/festival" className="mt-6 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white">
        축제 목록 보기
      </Link>
    </main>
  );
}
