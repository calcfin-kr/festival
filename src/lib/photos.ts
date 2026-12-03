// 사이트 곳곳의 대표 사진 — 모두 한국관광공사 TourAPI 제공, 공공누리 제1유형(출처표시, 변경 허용)
// 제1유형만 골랐기 때문에 원·배너 모양으로 잘라 써도 됩니다. 사진을 바꿀 때도 제1유형인지 꼭 확인하세요.
// (TourAPI 응답의 cpyrhtDivCd가 "Type1"인 사진)

export type Photo = { src: string; alt: string; contentId: string };

export const PHOTOS = {
  "hero-night": { src: "https://tong.visitkorea.or.kr/cms/resource/76/3368476_image2_1.jpg", alt: "광안대교", contentId: "128164" },
  "hero-sunrise": { src: "https://tong.visitkorea.or.kr/cms/resource/53/3583353_image2_1.jpg", alt: "간절곶", contentId: "128022" },
  "hero-winter": { src: "https://tong.visitkorea.or.kr/cms/resource/36/4065936_image2_1.jpg", alt: "대관령양떼목장", contentId: "129263" },
  "theme-christmas": { src: "https://tong.visitkorea.or.kr/cms/resource/82/3534482_image2_1.jpg", alt: "정동진해변", contentId: "128757" },
  "theme-winter": { src: "https://tong.visitkorea.or.kr/cms/resource/26/4064126_image2_1.jpg", alt: "모나용평 스키장", contentId: "131634" },
  "theme-night": { src: "https://tong.visitkorea.or.kr/cms/resource_photo/89/3020489_image2_1.JPG", alt: "경주 동궁과 월지", contentId: "128526" },
  "theme-food": { src: "https://tong.visitkorea.or.kr/cms/resource/08/4064808_image2_1.jpg", alt: "신포국제시장", contentId: "132381" },
  "area-capital": { src: "https://tong.visitkorea.or.kr/cms/resource/98/3487598_image2_1.jpg", alt: "경복궁", contentId: "126508" },
  "area-gangwon": { src: "https://tong.visitkorea.or.kr/cms/resource/38/4007638_image2_1.jpg", alt: "설악산 오색주전골", contentId: "125668" },
  "area-chungcheong": { src: "https://tong.visitkorea.or.kr/cms/resource/69/4085169_image2_1.jpg", alt: "단양 사인암", contentId: "129648" },
  "area-jeolla": { src: "https://tong.visitkorea.or.kr/cms/resource_photo/67/3516667_image2_1.jpg", alt: "전북 전주 한옥마을", contentId: "264284" },
  "area-gyeongsang": { src: "https://tong.visitkorea.or.kr/cms/resource/70/3506170_image2_1.jpg", alt: "경주 불국사", contentId: "126166" },
  "area-jeju": { src: "https://tong.visitkorea.or.kr/cms/resource_photo/26/3052926_image2_1.jpg", alt: "성산일출봉", contentId: "126435" },
  "city-seoul": { src: "https://tong.visitkorea.or.kr/cms/resource_photo/85/4120485_image2_1.JPG", alt: "광화문", contentId: "126512" },
  "city-busan": { src: "https://tong.visitkorea.or.kr/cms/resource/77/3368477_image2_1.jpg", alt: "광안대교", contentId: "128164" },
  "city-gangwon": { src: "https://tong.visitkorea.or.kr/cms/resource/37/4065937_image2_1.jpg", alt: "대관령양떼목장", contentId: "129263" },
  "city-jeju": { src: "https://tong.visitkorea.or.kr/cms/resource/85/4064285_image2_1.jpg", alt: "카멜리아힐", contentId: "741109" },
  "city-jeonju": { src: "https://tong.visitkorea.or.kr/cms/resource/96/4116496_image2_1.jpg", alt: "전주한옥마을전망대카페", contentId: "4119426" },
  "cat-sight": { src: "https://tong.visitkorea.or.kr/cms/resource_photo/24/3543324_image2_1.jpg", alt: "외도 보타니아", contentId: "126581" },
  "cat-farm": { src: "https://tong.visitkorea.or.kr/cms/resource/11/4145611_image2_1.jpg", alt: "제주양떼목장", contentId: "2791523" },
  "cat-leisure": { src: "https://tong.visitkorea.or.kr/cms/resource/45/3096245_image2_1.jpg", alt: "가평 레일바이크", contentId: "2361081" },
  "cat-culture": { src: "https://tong.visitkorea.or.kr/cms/resource/23/4177023_image2_1.jpg", alt: "계명대학교 행소박물관", contentId: "129826" },
  "cat-sea": { src: "https://tong.visitkorea.or.kr/cms/resource/04/4098804_image2_1.jpg", alt: "외달도 해수욕장", contentId: "2388283" },
  "cat-temple": { src: "https://tong.visitkorea.or.kr/cms/resource/43/3572443_image2_1.JPG", alt: "부석사", contentId: "127669" },
  "cat-walk": { src: "https://tong.visitkorea.or.kr/cms/resource/18/4072718_image2_1.jpg", alt: "사려니숲길", contentId: "2414827" },
  "cat-stay": { src: "https://tong.visitkorea.or.kr/cms/resource/78/4157678_image2_1.jpg", alt: "지소림한옥스테이", contentId: "4157951" },
  "cat-arboretum": { src: "https://tong.visitkorea.or.kr/cms/resource/20/4122020_image2_1.JPG", alt: "나주 은행나무 수목원", contentId: "2765253" },
  "cat-history": { src: "https://tong.visitkorea.or.kr/cms/resource/10/4125410_image2_1.jpg", alt: "서산 해미읍성", contentId: "125990" },
  "cat-class": { src: "https://tong.visitkorea.or.kr/cms/resource/43/2947643_image2_1.jpg", alt: "도자기카페 줄", contentId: "2946238" },
  "cat-nature": { src: "https://tong.visitkorea.or.kr/cms/resource/10/3575410_image2_1.jpg", alt: "봉래폭포", contentId: "126071" },
  "cat-fishing": { src: "https://tong.visitkorea.or.kr/cms/resource/31/4165731_image2_1.jpg", alt: "상무룡리낚시터", contentId: "2702352" },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

export const PHOTO_CREDIT = "사진: 한국관광공사 (공공누리 제1유형)";
