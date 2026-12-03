import Link from "next/link";
import type { ReactNode } from "react";

export default function SectionHeader({
  title,
  sub,
  href,
  extra,
}: {
  title: string;
  sub?: string;
  href?: string;
  extra?: ReactNode;
}) {
  return (
    <div className="mb-4 flex items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold text-ink md:text-2xl">{title}</h2>
        {sub && <p className="mt-1 text-sm text-muted">{sub}</p>}
        {extra}
      </div>
      {href && (
        <Link href={href} className="shrink-0 text-sm text-muted hover:text-brand">
          더보기 ›
        </Link>
      )}
    </div>
  );
}
