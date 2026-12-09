import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "문의하기 | 제품개발·금형·양산 상담 | HANDYHAND",
  description:
    "제품개발, 금형·양산, OEM 협력, 제조 컨설팅까지. 아이디어 단계에서도 상담 가능합니다. 핸디핸드(경기도 고양시) 070-8835-2311 · handyhand91@naver.com",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
