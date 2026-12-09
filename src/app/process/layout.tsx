import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "개발 프로세스 | 개발부터 납품까지 | HANDYHAND",
  description:
    "아이디어 하나가 완제품이 되기까지. 제품기획·제품디자인·기구설계·시제품 제작·금형·사출·양산·납품으로 이어지는 핸디핸드의 원스톱 제품개발 공정을 단계별로 안내합니다.",
  path: "/process",
});

export default function ProcessLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
