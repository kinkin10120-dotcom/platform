import type { Metadata } from "next";
import AppLayoutClient from "./AppLayoutClient";

export const metadata: Metadata = {
  title: "HANDYWORKS | 제조 파트너와 진짜로 연결되는 방법",
  description: "기획부터 납품까지 모든 과정을 한 곳에서 투명하게 공유합니다.",
  // 로그인 후 앱 내부 화면(고객·프로젝트·견적·계약·발주 등)은 전부 비공개 — 색인 금지.
  robots: { index: false, follow: false },
  icons: {
    icon: "/handyworks-favicon.png",
    apple: "/handyworks-favicon.png",
  },
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <AppLayoutClient>{children}</AppLayoutClient>;
}
