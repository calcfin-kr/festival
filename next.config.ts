import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // TourAPI 데이터 캐시 — 하루 1번만 새로 받아오고(무료 일일 호출 한도 절약),
  // 새로 받기에 실패하면 최대 30일까지 예전 데이터를 그대로 보여줌
  cacheLife: {
    tour: { stale: 300, revalidate: 60 * 60 * 24, expire: 60 * 60 * 24 * 30 },
  },
  partialPrefetching: true,
  images: {
    // Vercel 무료 요금제의 사진 최적화 한도를 넘어서 끔 — 사진은 한국관광공사 서버에서 바로 불러옴
    unoptimized: true,
    // TourAPI 대표 이미지 호스트
    remotePatterns: [
      { protocol: "https", hostname: "tong.visitkorea.or.kr" },
      { protocol: "http", hostname: "tong.visitkorea.or.kr" },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
