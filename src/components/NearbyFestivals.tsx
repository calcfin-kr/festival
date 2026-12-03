"use client";

import { useMemo, useState } from "react";
import type { Festival } from "@/data/home";
import { nearestRegion, regionsIn } from "@/lib/regions";
import Carousel from "./Carousel";
import FestivalCard from "./FestivalCard";
import SectionHeader from "./SectionHeader";

export default function NearbyFestivals({ festivals: all, today }: { festivals: Festival[]; today: string }) {
  // "곧 시작하는 축제" 섹션과 겹치지 않도록 진행 중인 축제(곧 끝나는 순)를 먼저, 예정 축제는 뒤에
  const festivals = useMemo(
    () => [...all.filter((f) => f.start <= today), ...all.filter((f) => f.start > today)],
    [all, today],
  );
  const [region, setRegion] = useState("전체");
  const [locating, setLocating] = useState(false);
  const [msg, setMsg] = useState("");

  // 데이터에 실제로 있는 지역만 선택지로 노출
  const regions = useMemo(() => ["전체", ...regionsIn(festivals)], [festivals]);

  const list = useMemo(
    () => (region === "전체" ? festivals : festivals.filter((f) => f.region === region)),
    [region, festivals],
  );

  const locate = () => {
    if (!navigator.geolocation) { setMsg("이 브라우저는 위치 정보를 지원하지 않아요."); return; }
    setLocating(true);
    setMsg("");
    navigator.geolocation.getCurrentPosition(
      (p) => { setRegion(nearestRegion(p.coords.latitude, p.coords.longitude)); setLocating(false); },
      () => { setMsg("위치 권한이 없어 직접 지역을 골라 주세요."); setLocating(false); },
      { timeout: 8000 },
    );
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <SectionHeader
        title="내 지역 축제"
        sub="지금 열리고 있는 축제부터, 곧 끝나는 순서로 보여드려요"
        href="/festival"
        extra={
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              onClick={locate}
              disabled={locating}
              className="rounded-full bg-brand px-3 py-1.5 text-xs font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
            >
              📍 {locating ? "찾는 중…" : "내 위치로 찾기"}
            </button>
            <select
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              aria-label="지역 선택"
              className="rounded-full border border-line bg-surface px-3 py-1.5 text-xs text-ink outline-none focus:border-brand"
            >
              {(regions.includes(region) ? regions : [...regions, region]).map((r) => <option key={r}>{r}</option>)}
            </select>
            {msg && <span className="text-xs text-muted">{msg}</span>}
          </div>
        }
      />
      {list.length ? (
        <Carousel label="내 지역 축제 목록">
          {list.slice(0, 20).map((f) => <FestivalCard key={f.id} f={f} />)}
        </Carousel>
      ) : (
        <p className="rounded-2xl bg-soft py-12 text-center text-sm text-muted">
          {region} 지역에 예정된 축제가 아직 없어요.
        </p>
      )}
    </section>
  );
}
