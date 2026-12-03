import type { Metadata } from "next";
import { Suspense } from "react";
import { getFestivalDetail } from "@/lib/tourapi";
import FestivalDetailView from "./FestivalDetailView";

export async function generateMetadata({ params }: PageProps<"/festival/[id]">): Promise<Metadata> {
  "use cache";
  const { id } = await params;
  const f = await getFestivalDetail(id).catch(() => null);
  if (!f) return { title: "축제 정보" };
  const description = (f.overview ?? `${f.place}에서 열리는 축제`).replace(/\s+/g, " ").slice(0, 120);
  return {
    title: f.title,
    description,
    openGraph: { title: f.title, description, images: f.images[0] ? [f.images[0].url] : undefined },
  };
}

export default function FestivalDetailPage({ params }: PageProps<"/festival/[id]">) {
  return (
    <main className="flex-1">
      {/* 주소의 id는 요청마다 달라지므로 Suspense 안에서 읽음 */}
      <Suspense fallback={<DetailSkeleton />}>
        <FestivalDetailView params={params} />
      </Suspense>
    </main>
  );
}

function DetailSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8" aria-busy="true" aria-label="축제 정보 불러오는 중">
      <div className="h-4 w-48 animate-pulse rounded bg-soft" />
      <div className="mt-4 h-9 w-2/3 animate-pulse rounded bg-soft" />
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <div className="aspect-[4/3] animate-pulse rounded-2xl bg-soft" />
        <div className="space-y-3">
          {Array.from({ length: 6 }, (_, i) => <div key={i} className="h-10 animate-pulse rounded-lg bg-soft" />)}
        </div>
      </div>
    </div>
  );
}
