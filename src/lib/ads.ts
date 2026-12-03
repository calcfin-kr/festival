// 구글 애드센스·사이트 주소 설정 — 값은 .env.local(배포 환경 변수)에서 읽습니다.

/** 애드센스 게시자 ID (예: ca-pub-1234567890123456). 형식이 틀리거나 비어 있으면 광고 코드를 넣지 않음 */
const raw = (process.env.ADSENSE_CLIENT ?? process.env.NEXT_PUBLIC_ADSENSE_CLIENT)?.trim() ?? "";
export const ADSENSE_CLIENT = /^ca-pub-\d{10,20}$/.test(raw) ? raw : "";
export const ADS_ENABLED = ADSENSE_CLIENT !== "";

/** 배포한 사이트 주소 (예: https://www.example.com). sitemap.xml·robots.txt에 쓰임 */
export const SITE_URL = ((process.env.SITE_URL ?? process.env.NEXT_PUBLIC_SITE_URL)?.trim() || "http://localhost:3010").replace(/\/+$/, "");
