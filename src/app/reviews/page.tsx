import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "여행자 리뷰", robots: { index: false } };

export default function Page() {
  return (
    <ComingSoon
      emoji="✍️"
      title="여행자 리뷰"
      desc="다녀온 축제와 여행지의 후기를 나누는 공간을 준비하고 있어요."
      links={[{ href: "/experience", label: "여행지 둘러보기" }, { href: "/notice", label: "공지사항" }]}
    />
  );
}
