import type { Metadata } from "next";
import { getFestivals } from "@/lib/tourapi";
import FestivalMap from "./FestivalMap";

export const metadata: Metadata = {
  title: "전국축제 지도",
  description: "지도에서 전국 축제 위치를 한눈에 확인하고 가까운 축제를 찾아보세요.",
};

export default async function MapPage() {
  const feed = await getFestivals();
  return (
    <main className="flex-1">
      <h1 className="sr-only">전국축제 지도</h1>
      <FestivalMap
        festivals={feed.items}
        today={feed.today}
        kakaoKey={process.env.KAKAO_MAP_KEY ?? process.env.NEXT_PUBLIC_KAKAO_MAP_KEY ?? ""}
        showDevHelp={process.env.NODE_ENV !== "production"}
      />
    </main>
  );
}
