import Image from "next/image";
import Link from "next/link";
import type { Place } from "@/lib/places";

export default function PlaceCard({ p }: { p: Place }) {
  return (
    <Link
      href={p.contentTypeId === "15" ? `/festival/${p.id}` : `/place/${p.id}`}
      className="block w-full overflow-hidden rounded-2xl border border-line bg-surface transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className={`relative grid aspect-[4/3] place-items-center bg-gradient-to-br ${p.gradient}`}>
        {p.image ? (
          <Image src={p.image} alt={p.title} fill sizes="(min-width: 1024px) 280px, (min-width: 640px) 33vw, 50vw" className="object-cover" />
        ) : (
          <span className="text-5xl">📍</span>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-2 py-0.5 text-[11px] font-semibold text-white">{p.typeLabel}</span>
      </div>
      <div className="p-4">
        <h3 className="line-clamp-1 font-bold text-ink">{p.title}</h3>
        <p className="mt-1 text-xs text-muted">📍 {p.place}</p>
      </div>
    </Link>
  );
}
