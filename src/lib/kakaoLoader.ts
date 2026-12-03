// 카카오맵 SDK를 한 번만 불러오는 로더 (클라이언트 전용)
// JavaScript 키는 브라우저에 노출되는 공개 키입니다. 대신 카카오 개발자 콘솔에서
// 허용 도메인(Web 플랫폼)을 등록해 다른 사이트에서 쓰지 못하게 막습니다.

let promise: Promise<typeof kakao> | null = null;

export function loadKakaoMaps(appKey: string): Promise<typeof kakao> {
  if (typeof window === "undefined") return Promise.reject(new Error("브라우저에서만 사용할 수 있어요"));
  if (window.kakao?.maps?.LatLng) return Promise.resolve(window.kakao);
  if (promise) return promise;

  promise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(appKey)}&autoload=false&libraries=clusterer`;
    script.async = true;
    script.onload = () => {
      // 키가 틀리거나 도메인이 등록되지 않으면 스크립트는 오지만 kakao 객체가 없음
      if (!window.kakao?.maps) {
        promise = null;
        reject(new Error("카카오맵 SDK 초기화 실패 (JavaScript 키 또는 등록 도메인을 확인하세요)"));
        return;
      }
      window.kakao.maps.load(() => resolve(window.kakao!));
    };
    script.onerror = () => {
      promise = null;
      script.remove();
      reject(new Error("카카오맵 SDK를 불러오지 못했어요 (네트워크 또는 키/도메인 설정 확인)"));
    };
    document.head.appendChild(script);
  });
  return promise;
}
