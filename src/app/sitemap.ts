import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

/**
 * sitemap.xml (Next.js App Router metadata route)
 * 결과: https://handyhand.co.kr/sitemap.xml
 *
 * 공개 마케팅 페이지만 등록합니다. 로그인 후 사용하는 (app) 화면은 robots.txt에서 제외합니다.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: `${SITE_URL}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/service`, lastModified, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/process`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/about`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/handyworks`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: "monthly", priority: 0.7 },
  ];
}
