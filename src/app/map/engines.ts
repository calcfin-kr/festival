// 지도 엔진 어댑터 (클라이언트 전용)
// 화면 쪽(FestivalMap)은 이 인터페이스만 쓰고, 실제 지도는 카카오맵 또는 OpenStreetMap(Leaflet)이 맡음.
import type * as Leaflet from "leaflet";
import { loadKakaoMaps } from "@/lib/kakaoLoader";

export type Pin = { id: string; lat: number; lng: number; title: string };

export interface MapEngine {
  kind: "kakao" | "osm";
  /** 마커를 모두 교체. fit=true면 마커가 다 보이도록 화면을 맞춤 */
  setPins(pins: Pin[], onClick: (id: string) => void, fit: boolean): void;
  /** 선택한 축제 말풍선. pin=null이면 닫음 */
  showBubble(pin: Pin | null, content: HTMLElement | null): void;
  /** 내 위치 표시 + 그쪽으로 이동 */
  showMe(lat: number, lng: number): void;
  destroy(): void;
}

const KOREA_CENTER: [number, number] = [36.3, 127.8];

/* ───────────── 카카오맵 ───────────── */

export async function createKakaoEngine(container: HTMLElement, appKey: string, onMapClick: () => void): Promise<MapEngine> {
  const k = await loadKakaoMaps(appKey);
  const map = new k.maps.Map(container, { center: new k.maps.LatLng(...KOREA_CENTER), level: 13 });
  map.addControl(new k.maps.ZoomControl(), k.maps.ControlPosition.RIGHT);
  const clusterer = new k.maps.MarkerClusterer({ map, averageCenter: true, minLevel: 8 });
  // 말풍선은 하나만 만들어 두고 선택할 때마다 내용·위치만 바꿈
  const bubble = new k.maps.CustomOverlay({ position: new k.maps.LatLng(...KOREA_CENTER), content: "", yAnchor: 1.25, zIndex: 10, clickable: true });
  let me: kakao.maps.CustomOverlay | null = null;
  k.maps.event.addListener(map, "click", onMapClick);

  return {
    kind: "kakao",
    setPins(pins, onClick, fit) {
      clusterer.clear();
      const bounds = new k.maps.LatLngBounds();
      const markers = pins.map((p) => {
        const pos = new k.maps.LatLng(p.lat, p.lng);
        bounds.extend(pos);
        const m = new k.maps.Marker({ position: pos, title: p.title });
        k.maps.event.addListener(m, "click", () => onClick(p.id));
        return m;
      });
      clusterer.addMarkers(markers);
      if (!fit) return;
      if (markers.length === 1) {
        map.setCenter(markers[0].getPosition());
        map.setLevel(6);
      } else if (markers.length > 1) {
        map.setBounds(bounds, 40, 40, 40, 40);
      }
    },
    showBubble(pin, content) {
      if (!pin || !content) {
        bubble.setMap(null);
        return;
      }
      const pos = new k.maps.LatLng(pin.lat, pin.lng);
      bubble.setContent(content);
      bubble.setPosition(pos);
      bubble.setMap(map);
      if (map.getLevel() > 7) map.setLevel(7, { animate: true });
      map.panTo(pos);
    },
    showMe(lat, lng) {
      const ll = new k.maps.LatLng(lat, lng);
      if (!me) me = new k.maps.CustomOverlay({ position: ll, content: meDot(), yAnchor: 0.5, xAnchor: 0.5, zIndex: 5 });
      me.setPosition(ll);
      me.setMap(map);
      map.setCenter(ll);
      map.setLevel(9);
    },
    destroy() {
      clusterer.clear();
      bubble.setMap(null);
      me?.setMap(null);
      container.replaceChildren();
    },
  };
}

/* ───────────── OpenStreetMap (Leaflet) ───────────── */

export async function createOsmEngine(container: HTMLElement, onMapClick: () => void): Promise<MapEngine> {
  // leaflet은 window를 참조하므로 브라우저에서만 불러옴
  const L = (await import("leaflet")).default;
  await import("leaflet.markercluster");

  const map = L.map(container, { zoomControl: false }).setView(KOREA_CENTER, 7);
  L.control.zoom({ position: "topright" }).addTo(map);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(map);

  const cluster = L.markerClusterGroup({ showCoverageOnHover: false, maxClusterRadius: 50 });
  map.addLayer(cluster);
  map.on("click", onMapClick);

  // 기본 마커 이미지는 번들러에서 경로가 깨지므로 CSS로 그린 핀 사용
  const icon = L.divIcon({
    className: "",
    html: '<span class="block h-6 w-6 -rotate-45 rounded-[50%_50%_50%_0] border-2 border-white bg-brand shadow-md"></span>',
    iconSize: [24, 24],
    iconAnchor: [12, 24],
  });

  const markers = new Map<string, Leaflet.Marker>();
  const popup = L.popup({ offset: [0, -20], closeButton: false, className: "fm-popup", autoPanPadding: [24, 24] });
  let me: Leaflet.CircleMarker | null = null;

  return {
    kind: "osm",
    setPins(pins, onClick, fit) {
      cluster.clearLayers();
      markers.clear();
      const list = pins.map((p) => {
        const m = L.marker([p.lat, p.lng], { icon, title: p.title }).on("click", () => onClick(p.id));
        markers.set(p.id, m);
        return m;
      });
      cluster.addLayers(list);
      if (!fit) return;
      if (list.length === 1) map.setView([pins[0].lat, pins[0].lng], 13);
      else if (list.length > 1) map.fitBounds(L.latLngBounds(pins.map((p) => [p.lat, p.lng] as [number, number])), { padding: [40, 40] });
    },
    showBubble(pin, content) {
      if (!pin || !content) {
        map.closePopup(popup);
        return;
      }
      const open = () => popup.setLatLng([pin.lat, pin.lng]).setContent(content).openOn(map);
      const m = markers.get(pin.id);
      // 마커가 묶음(클러스터) 안에 숨어 있으면 풀릴 때까지 확대한 뒤 말풍선을 띄움
      if (m) cluster.zoomToShowLayer(m, open);
      else open();
    },
    showMe(lat, lng) {
      if (!me) me = L.circleMarker([lat, lng], { radius: 8, color: "#fff", weight: 2, fillColor: "#3b82f6", fillOpacity: 1 });
      me.setLatLng([lat, lng]).addTo(map);
      map.setView([lat, lng], 10);
    },
    destroy() {
      map.remove();
    },
  };
}

function meDot() {
  const dot = document.createElement("div");
  dot.className = "h-4 w-4 rounded-full border-2 border-white bg-blue-500 shadow-[0_0_0_6px_rgba(59,130,246,0.25)]";
  dot.title = "내 위치";
  return dot;
}
