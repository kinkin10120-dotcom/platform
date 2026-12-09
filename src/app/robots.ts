import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// 로그인·HANDYWORKS 앱 화면·내부 API 프록시·테스트 경로는 크롤링 대상이 아니다.
// (해당 화면은 각자의 layout.tsx에서도 noindex를 건다 — robots 차단 + noindex 이중 방어)
const PRIVATE_PATHS = [
  "/login",
  "/api",
  "/v0",
  "/identitytoolkit.googleapis.com",
  "/securetoken.googleapis.com",
  "/home",
  "/clients",
  "/projects",
  "/inquiries",
  "/notices",
  "/quotes",
  "/templates",
  "/contracts",
  "/orders",
  "/supplier-quotes",
  "/supplier-orders",
  "/supplier-invoices",
  "/partners",
  "/organize",
  "/admin-accounts",
  "/admin-assistant",
  "/my-archive",
  "/my-contracts",
  "/my-inquiries",
  "/my-invoices",
  "/my-orders",
  "/my-products",
  "/my-quotes",
  "/my-supplier-orders",
  "/notification-settings",
  "/schedule-report",
];

// AI 검색 크롤러는 명시적으로 허용한다 — 정확한 인용을 받기 위한 GEO 정책이며,
// 기존 검색엔진(*)과 같은 비공개 경로 차단 규칙을 그대로 따른다.
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
      {
        userAgent: AI_CRAWLERS,
        allow: "/",
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
