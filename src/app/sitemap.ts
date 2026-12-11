import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

type Entry = {
  /** 한국어 페이지 경로 */
  ko: string;
  /** 대응하는 영문 페이지 경로 (없으면 생략) */
  en?: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
};

// 색인 대상은 공개 마케팅 페이지만. HANDYWORKS 앱 화면(/(app))·로그인·API는 제외한다.
const ENTRIES: Entry[] = [
  { ko: "/", en: "/en", changeFrequency: "weekly", priority: 1 },
  { ko: "/service", en: "/en/service", changeFrequency: "monthly", priority: 0.9 },
  { ko: "/about", en: "/en/about", changeFrequency: "monthly", priority: 0.8 },
  { ko: "/process", en: "/en/process", changeFrequency: "monthly", priority: 0.7 },
  // 공정별 GEO 상세 페이지. 질문형 검색·AI 답변 인용을 노리는 진입 페이지다.
  { ko: "/process/injection-molding", en: "/en/process/injection-molding", changeFrequency: "monthly", priority: 0.7 },
  { ko: "/process/die-casting", en: "/en/process/die-casting", changeFrequency: "monthly", priority: 0.7 },
  { ko: "/process/silicone-mold", en: "/en/process/silicone-mold", changeFrequency: "monthly", priority: 0.7 },
  { ko: "/process/cnc-machining", en: "/en/process/cnc-machining", changeFrequency: "monthly", priority: 0.7 },
  { ko: "/portfolio", en: "/en/portfolio", changeFrequency: "monthly", priority: 0.7 },
  { ko: "/ai-analysis", en: "/en/ai-analysis", changeFrequency: "monthly", priority: 0.8 },
  { ko: "/handyworks", changeFrequency: "monthly", priority: 0.6 },
  { ko: "/privacy", changeFrequency: "yearly", priority: 0.2 },
  { ko: "/terms", changeFrequency: "yearly", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return ENTRIES.flatMap((entry) => {
    const languages: Record<string, string> = { ko: `${SITE_URL}${entry.ko}` };
    if (entry.en) languages.en = `${SITE_URL}${entry.en}`;
    languages["x-default"] = `${SITE_URL}${entry.ko}`;

    const pages: MetadataRoute.Sitemap = [
      {
        url: `${SITE_URL}${entry.ko}`,
        lastModified: now,
        changeFrequency: entry.changeFrequency,
        priority: entry.priority,
        alternates: { languages },
      },
    ];

    if (entry.en) {
      pages.push({
        url: `${SITE_URL}${entry.en}`,
        lastModified: now,
        changeFrequency: entry.changeFrequency,
        // 영문 페이지는 한국어 원문의 보조 버전이므로 한 단계 낮춘다.
        priority: Math.round((entry.priority - 0.1) * 10) / 10,
        alternates: { languages },
      });
    }

    return pages;
  });
}
