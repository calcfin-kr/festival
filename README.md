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

## 배포 (Cloudflare Workers)

[@opennextjs/cloudflare](https://opennext.js.org/cloudflare)로 Cloudflare Workers에 배포합니다. 설정은 `wrangler.jsonc`, `open-next.config.ts`에 있습니다.

> Next.js는 **16.4.6에 고정**되어 있습니다. 16.5.0은 현재 어댑터(1.20.x)에서 모든 페이지가 500 오류를 냅니다.
> 올리기 전에 Linux 환경에서 `npm run preview`로 꼭 확인하세요. (Windows에서는 빌드 결과가 동작하지 않습니다)

### 처음 한 번

1. Cloudflare 대시보드 → **R2** → 버킷 `festival-opennext-cache` 만들기 (페이지·데이터 캐시)
2. **Workers & Pages → Create → Import a repository** → GitHub 저장소 선택
   - Build command: `npx opennextjs-cloudflare build`
   - Deploy command: `npx opennextjs-cloudflare deploy`
3. 환경 변수
   - **빌드 변수** (Settings → Build → Variables): `TOUR_API_KEY`, `NEXT_PUBLIC_KAKAO_MAP_KEY`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_ADSENSE_CLIENT`
   - **런타임 변수** (Settings → Variables and Secrets): `TOUR_API_KEY` (Secret)
   - `NEXT_PUBLIC_`으로 시작하는 값은 빌드 때 들어가므로 바꾸면 다시 배포해야 합니다.
4. **Settings → Domains & Routes → Add → Custom domain**에 도메인 추가 (도메인이 Cloudflare DNS에 있어야 함)
5. 카카오 개발자 콘솔의 JavaScript SDK 도메인에 배포 주소 추가

이후에는 `master`에 푸시할 때마다 자동으로 다시 배포됩니다.
