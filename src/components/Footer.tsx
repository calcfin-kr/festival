import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-line bg-soft">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-muted">
        <nav className="flex flex-wrap gap-x-4 gap-y-1 font-semibold text-ink">
          <Link href="/terms">서비스 이용약관</Link>
          <Link href="/privacy">개인정보 처리방침</Link>
          <Link href="/copyright">저작권정책</Link>
        </nav>
        <div className="mt-6 space-y-1 text-xs leading-relaxed">
          <p className="text-base font-bold text-ink">{SITE.name}</p>
          <p>상호 : (회사명) · 대표 : (대표자) · 사업자번호 : 000-00-00000</p>
          <p>주소 : (사업장 주소) · 고객센터 : 000-0000-0000</p>
          <p className="pt-3">축제 정보 출처: 한국관광공사 TourAPI · 배너·테마 사진: 한국관광공사 (공공누리 제1유형)</p>
          <p>Copyright © {SITE.name}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
