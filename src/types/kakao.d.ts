// 카카오맵 JavaScript SDK 중 이 프로젝트에서 쓰는 부분만 최소한으로 정의
declare namespace kakao.maps {
  function load(cb: () => void): void;

  class LatLng {
    constructor(lat: number, lng: number);
    getLat(): number;
    getLng(): number;
  }
  class LatLngBounds {
    constructor();
    extend(latlng: LatLng): void;
  }
  class Map {
    constructor(container: HTMLElement, options: { center: LatLng; level: number });
    setBounds(bounds: LatLngBounds, paddingTop?: number, paddingRight?: number, paddingBottom?: number, paddingLeft?: number): void;
    setCenter(latlng: LatLng): void;
    panTo(latlng: LatLng): void;
    setLevel(level: number, options?: { animate?: boolean }): void;
    getLevel(): number;
    relayout(): void;
    addControl(control: ZoomControl, position: number): void;
  }
  class ZoomControl {}
  const ControlPosition: { RIGHT: number; TOPRIGHT: number };

  class MarkerImage {
    constructor(src: string, size: Size, options?: { offset?: Point });
  }
  class Size {
    constructor(w: number, h: number);
  }
  class Point {
    constructor(x: number, y: number);
  }
  class Marker {
    constructor(options: { position: LatLng; title?: string; image?: MarkerImage; map?: Map; zIndex?: number });
    setMap(map: Map | null): void;
    getPosition(): LatLng;
    setImage(image: MarkerImage): void;
    setZIndex(z: number): void;
  }
  class CustomOverlay {
    constructor(options: { position: LatLng; content: HTMLElement | string; yAnchor?: number; xAnchor?: number; map?: Map; zIndex?: number; clickable?: boolean });
    setMap(map: Map | null): void;
    setPosition(latlng: LatLng): void;
    setContent(content: HTMLElement | string): void;
  }
  class MarkerClusterer {
    constructor(options: { map: Map; averageCenter?: boolean; minLevel?: number; gridSize?: number; disableClickZoom?: boolean });
    addMarkers(markers: Marker[]): void;
    clear(): void;
  }
  namespace event {
    function addListener(target: unknown, type: string, handler: () => void): void;
  }
}

interface Window {
  kakao?: typeof kakao;
}
