import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "서비스 | 원스톱 제품개발·제조 컨설팅 | HANDYHAND",
  description:
    "원스탑 제품 개발, 제조 컨설팅, 제조 소싱·생산 관리 대행, 크라우드펀딩 런칭까지. 제품기획·기구설계·시제품·금형·사출·양산·OEM/ODM 전 과정을 핸디핸드 하나로 진행합니다.",
  path: "/service",
});

export default function ServiceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
