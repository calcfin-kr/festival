import Link from "next/link";

/** 페이지 번호 (현재 페이지 주변 최대 5개). hrefFor로 각 페이지 주소를 만듦 */
export default function Pagination({ page, totalPages, hrefFor }: { page: number; totalPages: number; hrefFor: (p: number) => string }) {
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const nums = Array.from({ length: Math.min(5, totalPages) }, (_, i) => start + i);
  const base = "grid h-9 min-w-9 place-items-center rounded-full px-3 text-sm";

  return (
    <nav aria-label="페이지 이동" className="mt-10 flex items-center justify-center gap-1">
      {page > 1 ? (
        <Link href={hrefFor(page - 1)} className={`${base} text-ink hover:bg-soft`} aria-label="이전 페이지">‹</Link>
      ) : (
        <span className={`${base} text-line`} aria-hidden>‹</span>
      )}
      {nums.map((n) =>
        n === page ? (
          <span key={n} aria-current="page" className={`${base} bg-brand font-bold text-white`}>{n}</span>
        ) : (
          <Link key={n} href={hrefFor(n)} className={`${base} text-ink hover:bg-soft`}>{n}</Link>
        ),
      )}
      {page < totalPages ? (
        <Link href={hrefFor(page + 1)} className={`${base} text-ink hover:bg-soft`} aria-label="다음 페이지">›</Link>
      ) : (
        <span className={`${base} text-line`} aria-hidden>›</span>
      )}
    </nav>
  );
}
