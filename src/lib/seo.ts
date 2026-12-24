import type { Metadata } from "next";

/**
 * 공공데이터를 그대로 보여 주는 페이지(관광지 상세, 카테고리 목록 등)에 붙이는 설정.
 * 방문자는 그대로 이용할 수 있고, 검색 결과에서만 빠집니다.
 * 주의: robots.txt에서 이 주소들을 막으면 검색엔진이 noindex를 읽지 못하므로 막지 마세요.
 */
export const NOINDEX: NonNullable<Metadata["robots"]> = { index: false, follow: true };

/** true로 바꾸면 해설이 없는 축제 상세도 다시 검색에 노출하고 사이트맵에 넣음 */
export const INDEX_ALL_FESTIVALS = false;
