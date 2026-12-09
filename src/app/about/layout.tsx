import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "기업소개 | HANDYHAND 핸디핸드",
  description:
    "2013년 설립 이후 수백 개의 제품을 기획부터 납품까지 함께해온 제조 파트너 핸디핸드입니다. 원스탑 제품개발, 중국 광둥성 현지 사무소·공장 운영, 2005년 홍콩 설립 이후의 글로벌 네트워크를 소개합니다.",
  path: "/about",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
