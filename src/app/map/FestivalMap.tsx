"use client";

import "leaflet/dist/leaflet.css";
import "leaflet.markercluster/dist/MarkerCluster.css";
import "leaflet.markercluster/dist/MarkerCluster.Default.css";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import StatusBadge from "@/components/StatusBadge";
import type { Festival } from "@/data/home";
import { regionsIn } from "@/lib/regions";
import { createKakaoEngine, createOsmEngine, type MapEngine, type Pin } from "./engines";

type Status = "all" | "ongoing" | "upcoming";
type MapState = "loading" | "ready" | "error";

const fmt = (d: string) => d.slice(5).replace("-", ".");
const toPin = (f: Festival): Pin => ({ id: f.id, lat: f.lat!, lng: f.lng!, title: f.title });

/** 두 좌표 사이 거리(km) */
function distanceKm(a: [number, number], b: [number, number]) {
  const R = 6371;
  const dLat = ((b[0] - a[0]) * Math.PI) / 180;
  const dLng = ((b[1] - a[1]) * Math.PI) / 180;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos((a[0] * Math.PI) / 180) * Math.cos((b[0] * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

export default function FestivalMap({
  festivals,
  today,
  kakaoKey,
  showDevHelp,
}: {
  festivals: Festival[];
  today: string;
  kakaoKey: string;
  showDevHelp: boolean;
}) {
  const router = useRouter();
  const [region, setRegion] = useState("");
  const [status, setStatus] = useState<Status>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mapState, setMapState] = useState<MapState>("loading");
  const [mapError, setMapError] = useState("");
  const [engineKind, setEngineKind] = useState<MapEngine["kind"] | null>(null);
  const [fallbackReason, setFallbackReason] = useState("");
  const [myPos, setMyPos] = useState<[number, number] | null>(null);
  const [locMsg, setLocMsg] = useState("");

  const containerRef = useRef<HTMLDivElement>(null);
  const engineRef = useRef<MapEngine | null>(null);
  const queueRef = useRef<Promise<void>>(Promise.resolve());
  const itemRefs = useRef(new Map<string, HTMLLIElement>());

  const withCoords = useMemo(() => festivals.filter((f) => f.lat && f.lng), [festivals]);
  const regions = useMemo(() => regionsIn(withCoords), [withCoords]);

  const visible = useMemo(() => {
    let list = withCoords;
    if (region) list = list.filter((f) => f.region === region);
    if (status === "ongoing") list = list.filter((f) => f.start <= today);
    if (status === "upcoming") list = list.filter((f) => f.start > today);
    if (myPos) {
      list = [...list].sort((a, b) => distanceKm(myPos, [a.lat!, a.lng!]) - distanceKm(myPos, [b.lat!, b.lng!]));
    }
    return list;
  }, [withCoords, region, status, today, myPos]);

  const selected = visible.find((f) => f.id === selectedId) ?? null;

  /* 1) 지도 만들기: 카카오맵을 먼저 시도하고, 키가 없거나 실패하면 OpenStreetMap으로 */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    let engine: MapEngine | null = null;
    const onMapClick = () => setSelectedId(null);

    // 지도 생성은 비동기라, 개발 모드에서 effect가 두 번 실행되면 같은 칸에 지도가 두 번 붙을 수 있음.
    // 이전 생성/정리가 끝난 뒤에 차례로 실행하고, 이미 취소된 실행은 건너뜀.
    const run = async () => {
      if (cancelled) return;
      let reason = "";
      if (kakaoKey) {
        try {
          engine = await createKakaoEngine(container, kakaoKey, onMapClick);
        } catch (e) {
          reason = e instanceof Error ? e.message : String(e);
        }
      } else {
        reason = "KAKAO_MAP_KEY 미설정";
      }
      if (!engine) engine = await createOsmEngine(container, onMapClick);
      if (cancelled) {
        engine.destroy();
        return;
      }
      engineRef.current = engine;
      setEngineKind(engine.kind);
      setFallbackReason(reason);
      setMapState("ready");
    };

    queueRef.current = queueRef.current.then(run).catch((e: unknown) => {
      if (cancelled) return;
      setMapError(e instanceof Error ? e.message : String(e));
      setMapState("error");
    });

    return () => {
      cancelled = true;
      engine?.destroy();
      engine = null;
      engineRef.current = null;
    };
  }, [kakaoKey]);

  /* 2) 보이는 축제가 바뀌면 마커 다시 그리기 (내 위치 기준으로 볼 때는 화면을 옮기지 않음) */
  useEffect(() => {
    if (mapState !== "ready") return;
    engineRef.current?.setPins(visible.map(toPin), setSelectedId, !myPos);
  }, [visible, mapState, myPos]);

  /* 3) 선택한 축제 말풍선 */
  useEffect(() => {
    if (mapState !== "ready") return;
    const engine = engineRef.current;
    if (!engine) return;
    if (!selected) {
      engine.showBubble(null, null);
      return;
    }
    engine.showBubble(
      toPin(selected),
      buildBubble(selected, () => router.push(`/festival/${selected.id}`), () => setSelectedId(null)),
    );
  }, [selected, mapState, router]);

  /* 선택하면 목록에서도 그 항목이 보이도록 */
  useEffect(() => {
    if (!selectedId) return;
    itemRefs.current.get(selectedId)?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [selectedId]);

  const locate = () => {
    if (!navigator.geolocation) {
      setLocMsg("이 브라우저는 위치 정보를 지원하지 않아요.");
      return;
    }
    setLocMsg("위치 찾는 중…");
    navigator.geolocation.getCurrentPosition(
      (p) => {
        setMyPos([p.coords.latitude, p.coords.longitude]);
        setLocMsg("가까운 순으로 정렬했어요.");
        engineRef.current?.showMe(p.coords.latitude, p.coords.longitude);
      },
      () => setLocMsg("위치 권한이 없어 내 위치를 찾지 못했어요."),
      { timeout: 8000 },
    );
  };

  const select = (id: string) => {
    if (mapState !== "ready") {
      router.push(`/festival/${id}`);
      return;
    }
    setSelectedId(id);
    // 모바일: 목록에서 고르면 지도가 보이도록 위로
    if (window.matchMedia("(max-width: 1023px)").matches) {
      containerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-4 px-4 py-4 lg:grid-cols-[minmax(0,1fr)_380px] lg:py-6">
      {/* 지도 */}
      <div className="relative h-[55vh] scroll-mt-40 overflow-hidden rounded-2xl border border-line bg-soft lg:sticky lg:top-40 lg:h-[calc(100vh-190px)]">
        {/* z-0: Leaflet 내부 레이어(z-index 400 등)가 사이트 헤더 위로 올라오지 않도록 */}
        <div ref={containerRef} className="absolute inset-0 z-0" />
        {mapState !== "ready" && <MapPlaceholder state={mapState} error={mapError} />}
        {mapState === "ready" && engineKind === "osm" && showDevHelp && fallbackReason && (
          <p className="absolute left-3 top-3 z-10 max-w-[70%] rounded-lg bg-amber-100/95 px-3 py-1.5 text-[11px] leading-snug text-amber-900 shadow">
            개발 모드 안내: 카카오맵 대신 OpenStreetMap으로 표시 중 ({fallbackReason})
          </p>
        )}
        {mapState === "ready" && (
          <button
            onClick={locate}
            className="absolute bottom-4 left-4 z-10 rounded-full bg-surface px-4 py-2 text-sm font-semibold text-ink shadow-lg hover:bg-soft"
          >
            📍 내 위치
          </button>
        )}
      </div>

      {/* 필터 + 목록 */}
      <section aria-label="축제 목록" className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="지역 선택"
            value={region}
            onChange={(e) => { setRegion(e.target.value); setSelectedId(null); }}
            className="h-10 flex-1 rounded-full border border-line bg-surface px-4 text-sm text-ink outline-none focus:border-brand"
          >
            <option value="">전국</option>
            {regions.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <div role="radiogroup" aria-label="진행 상태" className="flex gap-1 rounded-full bg-soft p-1">
            {([["all", "전체"], ["ongoing", "진행중"], ["upcoming", "예정"]] as const).map(([v, label]) => (
              <button
                key={v}
                role="radio"
                aria-checked={status === v}
                onClick={() => { setStatus(v); setSelectedId(null); }}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${status === v ? "bg-surface text-brand shadow-sm" : "text-muted hover:text-ink"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-muted">
          지도에 표시된 축제 <strong className="text-ink">{visible.length}</strong>건
          {withCoords.length < festivals.length && ` · 위치 정보 없는 ${festivals.length - withCoords.length}건 제외`}
          {locMsg && <span className="block text-xs">{locMsg}</span>}
        </p>

        {visible.length ? (
          <ul className="flex flex-col gap-2">
            {visible.map((f) => {
              const active = f.id === selectedId;
              return (
                <li
                  key={f.id}
                  ref={(el) => { if (el) itemRefs.current.set(f.id, el); else itemRefs.current.delete(f.id); }}
                  className={`flex gap-3 rounded-xl border p-2 transition ${active ? "border-brand bg-brand-soft" : "border-line bg-surface hover:bg-soft"}`}
                >
                  <button onClick={() => select(f.id)} className="flex min-w-0 flex-1 gap-3 text-left">
                    <span className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-gradient-to-br ${f.gradient}`}>
                      {f.image ? (
                        <Image src={f.image} alt="" fill sizes="64px" className="object-cover" />
                      ) : (
                        <span className="grid h-full place-items-center text-2xl">{f.emoji}</span>
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-1.5">
                        <StatusBadge start={f.start} end={f.end} className="shrink-0 !px-1.5 !text-[11px]" />
                        <span className="truncate text-sm font-bold text-ink">{f.title}</span>
                      </span>
                      <span className="mt-1 block text-xs text-muted">{fmt(f.start)} ~ {fmt(f.end)}</span>
                      <span className="mt-0.5 block truncate text-xs text-muted">
                        📍 {f.place}
                        {myPos && ` · ${distanceKm(myPos, [f.lat!, f.lng!]).toFixed(1)}km`}
                      </span>
                    </span>
                  </button>
                  <Link href={`/festival/${f.id}`} className="self-center whitespace-nowrap px-1 text-xs font-semibold text-brand hover:underline">
                    상세 ›
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="rounded-2xl bg-soft py-12 text-center text-sm text-muted">조건에 맞는 축제가 없어요.</p>
        )}
      </section>
    </div>
  );
}

/** 말풍선 DOM (제목 등은 textContent로 넣어 HTML 주입을 막음) */
function buildBubble(f: Festival, onOpen: () => void, onClose: () => void) {
  const box = document.createElement("div");
  box.className = "relative w-60 rounded-xl border border-line bg-surface p-3 text-left shadow-xl";

  const close = document.createElement("button");
  close.type = "button";
  close.setAttribute("aria-label", "닫기");
  close.textContent = "×";
  close.className = "absolute right-2 top-1 text-lg leading-none text-muted hover:text-ink";
  close.onclick = (e) => { e.stopPropagation(); onClose(); };

  const title = document.createElement("p");
  title.className = "pr-4 text-sm font-bold leading-snug text-ink";
  title.textContent = f.title;

  const meta = document.createElement("p");
  meta.className = "mt-1 text-xs text-muted";
  meta.textContent = `${f.start.replaceAll("-", ".")} ~ ${f.end.replaceAll("-", ".")} · ${f.place}`;

  const open = document.createElement("button");
  open.type = "button";
  open.textContent = "상세 보기 ›";
  open.className = "mt-2 rounded-full bg-brand px-3 py-1 text-xs font-bold text-white hover:bg-brand-dark";
  open.onclick = (e) => { e.stopPropagation(); onOpen(); };

  // 카카오맵 길찾기 (새 창, 상세 페이지와 같은 링크 형식)
  const route = document.createElement("a");
  route.href = `https://map.kakao.com/link/to/${encodeURIComponent(f.eventPlace || f.title)},${f.lat},${f.lng}`;
  route.target = "_blank";
  route.rel = "noopener noreferrer";
  route.textContent = "🚗 길찾기";
  route.className = "mt-2 rounded-full border border-line px-3 py-1 text-xs font-bold text-ink hover:bg-soft";
  route.onclick = (e) => e.stopPropagation();

  const actions = document.createElement("div");
  actions.className = "flex flex-wrap gap-1.5";
  actions.append(open, route);

  // 말풍선 꼬리
  const tail = document.createElement("span");
  tail.className = "absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-line bg-surface";

  box.append(close, title, meta, actions, tail);
  return box;
}

function MapPlaceholder({ state, error }: { state: MapState; error: string }) {
  if (state === "loading") {
    return <div className="absolute inset-0 z-10 grid place-items-center text-sm text-muted">지도를 불러오는 중…</div>;
  }
  // 카카오맵과 OpenStreetMap 모두 실패한 경우 (네트워크 문제 등)
  return (
    <div className="absolute inset-0 z-10 grid place-items-center bg-soft p-6 text-center">
      <div className="max-w-sm">
        <p className="text-4xl">🗺️</p>
        <p className="mt-3 font-bold text-ink">지도를 표시할 수 없어요</p>
        <p className="mt-1 text-sm text-muted">목록에서 축제를 확인할 수 있어요.</p>
        {error && <p className="mt-3 text-xs text-muted">({error})</p>}
      </div>
    </div>
  );
}
