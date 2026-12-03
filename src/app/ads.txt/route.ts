import { ADSENSE_CLIENT } from "@/lib/ads";

// /ads.txt — 애드센스 판매자 인증 파일. 게시자 ID가 없으면 404
export function GET() {
  if (!ADSENSE_CLIENT) return new Response("Not Found", { status: 404 });
  const pub = ADSENSE_CLIENT.replace(/^ca-/, "");
  return new Response(`google.com, ${pub}, DIRECT, f08c47fec0942fa0\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
