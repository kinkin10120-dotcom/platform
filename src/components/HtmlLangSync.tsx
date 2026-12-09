"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * `<html lang>`을 현재 경로에 맞춰 보정한다.
 *
 * App Router에서 <html>은 루트 레이아웃(src/app/layout.tsx)에서만 렌더되므로, /en 이하 영문
 * 페이지도 서버가 내려주는 HTML에는 lang="ko"가 찍힌다(Search OS 진단에서 지적된 항목).
 * 루트 레이아웃에서 headers()로 경로를 읽으면 사이트 전체가 동적 렌더링으로 바뀌어 정적
 * 페이지의 SEO 이점을 잃기 때문에, 정적 HTML은 그대로 두고 클라이언트에서 lang만 정확히
 * 맞춘다. 서버 HTML 기준 언어 신호는 각 페이지의 hreflang(alternates.languages)이 담당한다.
 */
export function HtmlLangSync() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;
    const lang = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "ko";
    if (document.documentElement.lang !== lang) {
      document.documentElement.lang = lang;
    }
  }, [pathname]);

  return null;
}
