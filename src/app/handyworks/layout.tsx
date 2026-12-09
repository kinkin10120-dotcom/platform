import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "HandyWorks | 제조 파트너와 진짜로 연결되는 방법",
    description:
      "기획부터 납품까지 모든 과정을 한 곳에서 투명하게 공유합니다. 카톡과 이메일로 파편화된 소통을 하나의 플랫폼으로 통합한 제조 프로젝트 관리 서비스, HANDYWORKS.",
    path: "/handyworks",
  }),
  icons: {
    icon: "/handyworks-favicon.png",
    apple: "/handyworks-favicon.png",
  },
};

export default function HandyWorksLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
