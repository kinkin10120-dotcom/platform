import type { MetadataRoute } from "next";
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { SITE_URL } from "@/lib/seo";

type Entry = {
  /** 한국어 페이지 경로 */
  ko: string;
  /** 대응하는 영문 페이지 경로 (없으면 생략) */
  en?: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
  priority: number;
};

const APP_DIR = path.join(process.cwd(), "src/app");
// git 정보를 못 가져오는 빌드 환경(예: 얕은 클론)에서 쓰는 안전한 대체값.
// 매 빌드마다 "지금"을 찍으면 콘텐츠가 그대로인데도 신선한 척하는 신호가 되므로,
// 실제 git 커밋 날짜를 쓰고 이 값은 그 경로가 실패했을 때만 쓴다.
const FALLBACK_DATE = new Date("2026-12-11T00:00:00+09:00");

/** route(예: "/process/die-casting")에 해당하는 src/app 하위 폴더의 .ts(x) 파일 전체 경로. */
function filesForRoute(route: string): string[] {
  const dir = route === "/" ? APP_DIR : path.join(APP_DIR, route);
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => name.endsWith(".tsx") || name.endsWith(".ts"))
    .map((name) => path.join(dir, name));
}

function lastCommitDate(filePath: string): Date | null {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", filePath], {
      cwd: process.cwd(),
    })
      .toString()
      .trim();
    return out ? new Date(out) : null;
  } catch {
    return null;
  }
}

/** route를 구성하는 파일들 중 가장 최근에 실제로 커밋된 날짜. 못 구하면 FALLBACK_DATE. */
function lastModifiedForRoute(route: string): Date {
  const dates = filesForRoute(route)
    .map(lastCommitDate)
    .filter((d): d is Date => d !== null);
  if (dates.length === 0) return FALLBACK_DATE;
  return new Date(Math.max(...dates.map((d) => d.getTime())));
}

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
  return ENTRIES.flatMap((entry) => {
    const languages: Record<string, string> = { ko: `${SITE_URL}${entry.ko}` };
    if (entry.en) languages.en = `${SITE_URL}${entry.en}`;
    languages["x-default"] = `${SITE_URL}${entry.ko}`;

    const pages: MetadataRoute.Sitemap = [
      {
        url: `${SITE_URL}${entry.ko}`,
        lastModified: lastModifiedForRoute(entry.ko),
        changeFrequency: entry.changeFrequency,
        priority: entry.priority,
        alternates: { languages },
      },
    ];

    if (entry.en) {
      pages.push({
        url: `${SITE_URL}${entry.en}`,
        lastModified: lastModifiedForRoute(entry.en),
        changeFrequency: entry.changeFrequency,
        // 영문 페이지는 한국어 원문의 보조 버전이므로 한 단계 낮춘다.
        priority: Math.round((entry.priority - 0.1) * 10) / 10,
        alternates: { languages },
      });
    }

    return pages;
  });
}
