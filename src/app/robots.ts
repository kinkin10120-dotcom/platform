import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * robots.txt (Next.js App Router metadata route)
 * 결과: https://handyhand.co.kr/robots.txt
 *
 * 공개 마케팅 페이지(/, /about, /service, /process, /handyworks, /contact)만 수집을 허용하고,
 * 로그인 후 사용하는 사내 업무 화면과 API는 수집 대상에서 제외합니다.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/home",
          "/login",
          "/clients",
          "/projects",
          "/inquiries",
          "/notices",
          "/quotes",
          "/templates",
          "/api/",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
