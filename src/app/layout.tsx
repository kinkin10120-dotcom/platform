import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { HtmlLangSync } from "@/components/HtmlLangSync";
import { JsonLd } from "@/components/JsonLd";
import { SITE_NAME, SITE_URL, siteJsonLd } from "@/lib/seo";

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#000000",
  // 홈 화면에 추가한 PWA(standalone)는 iOS에서 상태 표시줄이 웹 콘텐츠 위에 오버레이로
  // 그려진다(appleWebApp.statusBarStyle 값과 무관하게) — viewport-fit=cover가 없으면
  // safe-area-inset-* 값이 항상 0으로 계산돼, 아래 헤더의 안전영역 패딩이 무의미해진다.
  viewportFit: "cover",
};

const HOME_TITLE = "HANDYHAND | 아이디어에서 완제품까지";
const HOME_DESCRIPTION =
  "제품기획 · 설계 · 개발 · 금형 · 양산을 한 번에. 2013년 설립 이후 수백 개의 제품을 함께해온 제조 파트너 핸디핸드입니다.";

// 사이트 검증 메타태그 — 검증 토큰은 공개 값이므로 저장소에 기본값으로 두고,
// Vercel 환경변수가 있으면 그것으로 덮어쓴다(토큰을 바꿀 때 재배포 없이 교체 가능).
const NAVER_SITE_VERIFICATION = "470e2ad7cad0371edc676ef8cfead8fbfa09ca5d";
const GOOGLE_SITE_VERIFICATION = "miU2HZEczDjxB5hNcS668jWoxS7nCGupwEVS_l_BD1M";

const googleVerification =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || GOOGLE_SITE_VERIFICATION || undefined;
const naverVerification =
  process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION || NAVER_SITE_VERIFICATION || undefined;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  applicationName: SITE_NAME,
  icons: {
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "black",
  },
  // 검색 로봇 기본값 — 색인 허용. 비공개 경로(/login, HANDYWORKS 앱 화면)는 각자 noindex로 덮어쓴다.
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: googleVerification,
    other: naverVerification ? { "naver-site-verification": naverVerification } : {},
  },
  // 홈("/")의 canonical·hreflang. 다른 페이지는 각자 pageMetadata()로 자신의 값으로 덮어쓴다.
  alternates: {
    canonical: "/",
    languages: { ko: "/", en: "/en", "x-default": "/" },
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [{ url: "/og-image.png", width: 1080, height: 1080, alt: HOME_TITLE }],
    locale: "ko_KR",
    alternateLocale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: "제품기획 · 설계 · 개발 · 금형 · 양산을 한 번에.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  return (
    <html lang="ko">
      <body>
        <JsonLd data={siteJsonLd()} />
        <HtmlLangSync />
        {gaId && <GoogleAnalytics gaId={gaId} />}
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
