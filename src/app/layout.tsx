import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { COMPANY, SITE_NAME, SITE_URL, siteStructuredData } from "@/lib/seo";

export const viewport: Viewport = {
  colorScheme: "light",
};

/**
 * 검색엔진 소유 확인 코드.
 *
 * - Google Search Console: NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
 * - 네이버 서치어드바이저: NEXT_PUBLIC_NAVER_SITE_VERIFICATION
 *
 * 값을 .env.local(또는 배포 환경변수)에 넣으면 해당 meta 태그가 자동으로 출력됩니다.
 * 값이 없으면 태그를 만들지 않으므로, 코드는 그대로 두고 환경변수만 추가하면 됩니다.
 */
const googleSiteVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const naverSiteVerification = process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION;

const verification: Metadata["verification"] = {
  ...(googleSiteVerification ? { google: googleSiteVerification } : {}),
  ...(naverSiteVerification
    ? { other: { "naver-site-verification": naverSiteVerification } }
    : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "HANDYHAND | 아이디어에서 완제품까지",
  icons: {
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  description: "제품기획 · 설계 · 개발 · 금형 · 양산을 한 번에. 2005년부터 글로벌 파트너와 함께해온 제품개발 전문기업입니다.",
  applicationName: SITE_NAME,
  authors: [{ name: COMPANY.name, url: SITE_URL }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  keywords: [
    "핸디핸드",
    "HANDYHAND",
    "제품개발",
    "제품기획",
    "제품디자인",
    "기구설계",
    "시제품 제작",
    "금형",
    "사출",
    "양산",
    "OEM",
    "ODM",
    "제조 컨설팅",
    "원스톱 제품개발",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  ...(Object.keys(verification).length > 0 ? { verification } : {}),
  openGraph: {
    title: "HANDYHAND | 아이디어에서 완제품까지",
    description: "제품기획 · 설계 · 개발 · 금형 · 양산을 한 번에. 2005년부터 글로벌 파트너와 함께해온 제품개발 전문기업입니다.",
    url: SITE_URL,
    siteName: "HANDYHAND",
    locale: "ko_KR",
    images: [{ url: "/og-image.png", width: 1080, height: 1080, alt: "HANDYHAND - 아이디어에서 완제품까지" }],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "HANDYHAND | 아이디어에서 완제품까지",
    description: "제품기획 · 설계 · 개발 · 금형 · 양산을 한 번에.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        {/* 구조화 데이터(JSON-LD): Organization / WebSite / Service — 검색엔진 및 네이버 지식정보 노출용 */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteStructuredData) }}
        />
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
