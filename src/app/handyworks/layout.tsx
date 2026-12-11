import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

const baseMetadata = pageMetadata({
  title: "HANDYWORKS | 제조 파트너와 진짜로 연결되는 방법",
  description: "기획부터 납품까지 모든 과정을 한 곳에서 투명하게 공유합니다.",
  path: "/handyworks",
});

export const metadata: Metadata = {
  ...baseMetadata,
  icons: {
    icon: "/handyworks-favicon.png",
    apple: "/handyworks-favicon.png",
  },
  openGraph: {
    ...baseMetadata.openGraph,
    title: "HANDYWORKS | 제조 파트너와 진짜로 연결되는 방법",
    description: "기획부터 납품까지 모든 과정을 HANDYWORKS 플랫폼 한 곳에서 투명하게 공유합니다.",
    siteName: "HANDYWORKS",
  },
  twitter: {
    card: "summary_large_image",
    title: "HANDYWORKS | 제조 파트너와 진짜로 연결되는 방법",
    description: "기획부터 납품까지 모든 과정을 한 곳에서 투명하게 공유합니다.",
    images: ["/og-image.png"],
  },
};

export default function HandyWorksLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
