import { NextRequest } from "next/server";

/**
 * 어디에도 매칭되지 않는 모든 경로의 최종 처리.
 *
 * Vercel은 매칭되는 라우트가 전혀 없는 요청을 정적으로 미리 만들어둔 404 페이지로 CDN
 * 엣지에서 바로 응답해버려(캐시 HIT), Middleware(src/middleware.ts)를 건너뛴다 —
 * 그래서 예전 쇼핑몰 URL(/bbs/..., ?idx=...)에 410을 주려면 "매칭되는 라우트"가
 * 실제로 있어야 한다. 이 catch-all이 바로 그 라우트다: 모든 비매칭 경로가 여기로
 * 오므로, 캐시 우회가 보장된다.
 *
 * 그 외 진짜 존재하지 않는 경로는 예전 src/app/not-found.tsx와 같은 내용의 404를 돌려준다.
 */

function isLegacyShopUrl(url: URL): boolean {
  return url.pathname.startsWith("/bbs") || url.searchParams.has("idx");
}

function page(status: number, eyebrow: string, heading: string, message: string): Response {
  const html = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${heading} | HANDYHAND</title>
</head>
<body style="margin:0;display:flex;min-height:100vh;flex-direction:column;align-items:center;justify-content:center;background:#fff;padding:24px;text-align:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#1d1d1f">
  <img src="/logo.png" alt="HANDYHAND" style="margin-bottom:32px;height:24px;width:auto" />
  <p style="margin:0 0 8px;font-size:12px;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;color:#86868b">${eyebrow}</p>
  <h1 style="margin:0 0 12px;font-size:24px;font-weight:700;color:#1d1d1f">${heading}</h1>
  <p style="margin:0 0 32px;max-width:360px;font-size:14px;line-height:1.6;color:#86868b">${message}</p>
  <a href="/" style="border-radius:9999px;background:#1d1d1f;padding:12px 24px;font-size:14px;font-weight:600;color:#fff;text-decoration:none">홈으로 돌아가기</a>
</body>
</html>`;
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8" } });
}

export async function GET(request: NextRequest) {
  const url = new URL(request.url);

  if (isLegacyShopUrl(url)) {
    return page(410, "410", "더 이상 제공되지 않는 페이지입니다", "예전 쇼핑몰 페이지로, 현재는 서비스하지 않습니다.");
  }

  return page(404, "404", "페이지를 찾을 수 없습니다", "주소가 잘못되었거나, 페이지가 이동 또는 삭제되었을 수 있습니다.");
}
