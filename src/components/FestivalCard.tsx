import Image from "next/image";
import Link from "next/link";
import type { Festival } from "@/data/home";
import StatusBadge from "./StatusBadge";

const fmt = (d: string) => d.replaceAll("-", ".");

const CAROUSEL_WIDTH = "w-[220px] shrink-0 snap-start md:w-[260px]";

/** layout="carousel"(기본): 가로 슬라이드용 고정 폭 / "grid": 그리드 칸 폭에 맞춤 */
export default function FestivalCard({ f, layout = "carousel" }: { f: Festival; layout?: "carousel" | "grid" }) {
  return (
    <Link
      href={`/festival/${f.id}`}
      className={`block overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:shadow-lg ${layout === "grid" ? "w-full" : CAROUSEL_WIDTH}`}
    >
      <div className={`relative grid aspect-[4/3] place-items-center bg-gradient-to-br ${f.gradient}`}>
        {f.image ? (
          <Image src={f.image} alt={f.title} fill sizes={layout === "grid" ? "(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw" : "(min-width: 768px) 260px, 220px"} className="object-cover" />
        ) : (
          <span className="text-6xl drop-shadow-lg">{f.emoji}</span>
        )}
        <StatusBadge start={f.start} end={f.end} className="absolute left-3 top-3" />
      </div>
      <div className="p-4">
        <h3 className="line-clamp-1 font-bold text-ink">{f.title}</h3>
        <p className="mt-1 text-sm text-muted">{fmt(f.start)} ~ {fmt(f.end)}</p>
        <p className="mt-2 text-xs text-muted">📍 {f.place}</p>
      </div>
    </Link>
  );
}
