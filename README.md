# 축제로

전국 축제 일정과 체험·여행 정보를 모은 Next.js 사이트입니다. 데이터는 한국관광공사 TourAPI에서 받아 옵니다.

## 개발

```bash
cp .env.example .env.local   # 키 입력
npm install
npm run dev                  # http://localhost:3010
```

- 공지 쓰기·수정·삭제: 개발 서버에서 `/notice` → 글쓰기 (결과는 `src/data/notices.json`)
- 직접 등록하는 축제: `src/data/customFestivals.ts`
- 사이트 이름·운영자 정보: `src/lib/site.ts`

## 배포 (Vercel)

설정은 `vercel.json`에 있습니다 (서버 지역: 서울 `icn1`).

### 처음 한 번

1. [vercel.com](https://vercel.com) → **Add New → Project** → GitHub 저장소 Import (Framework: Next.js, 나머지는 기본값)
2. **Environment Variables**에 입력
   - `TOUR_API_KEY`, `NEXT_PUBLIC_KAKAO_MAP_KEY`, `NEXT_PUBLIC_SITE_URL` (예: `https://www.example.com`)
   - 애드센스 승인 후 `NEXT_PUBLIC_ADSENSE_CLIENT` (예: `ca-pub-1234567890123456`)
   - `NEXT_PUBLIC_`으로 시작하는 값은 빌드 때 들어가므로 바꾸면 **Redeploy** 해야 합니다.
3. **Settings → Domains**에 도메인 추가 → 안내하는 DNS 레코드(A 또는 CNAME)를 도메인 업체에 등록
4. 카카오 개발자 콘솔의 JavaScript SDK 도메인에 배포 주소 추가

이후에는 `master`에 푸시할 때마다 자동으로 다시 배포됩니다.
