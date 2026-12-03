import Link from "next/link";

export default function PlaceNotFound() {
  return (
    <main className="mx-auto flex max-w-6xl flex-1 flex-col items-center px-4 py-24 text-center">
      <p className="text-5xl">🧭</p>
      <h1 className="mt-4 text-xl font-bold text-ink">여행 정보를 찾을 수 없어요</h1>
      <p className="mt-2 text-sm text-muted">삭제되었거나 주소가 잘못된 것 같아요.</p>
      <Link href="/experience" className="mt-6 rounded-full bg-brand px-5 py-2.5 text-sm font-bold text-white">체험·여행정보 보기</Link>
    </main>
  );
}
