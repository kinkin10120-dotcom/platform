import { NextResponse, type NextRequest } from "next/server";

/**
 * 예전 쇼핑몰(휴대폰 케이스 판매) 시절 URL이 구글 색인에 남아 있어, 410 Gone을 명시적으로
 * 돌려줘 구글이 더 빨리 인덱스에서 빼도록 한다. 404보다 410이 "영구 삭제" 신호로 더 강하다.
 *
 * 대상: `/bbs/...` 경로, 그리고 `?idx=...` 쿼리스트링이 붙은 요청 전부(옛 쇼핑몰 상품
 * 상세 URL 패턴 — /applewatch7/?idx=47, /99/?idx=54 등). 지금 앱은 이 쿼리파라미터를
 * 전혀 쓰지 않으므로 오탐 위험이 없다. 나중에 `idx` 쿼리파라미터를 실제 기능에 쓰게 되면
 * 이 규칙을 다시 봐야 한다.
 */
function isLegacyShopUrl(request: NextRequest): boolean {
  const { pathname, searchParams } = request.nextUrl;
  return pathname.startsWith("/bbs") || searchParams.has("idx");
}

const GONE_HTML = `<!DOCTYPE html>
<html lang="ko">
<head><meta charset="utf-8"><title>410 Gone</title></head>
<body style="font-family:-apple-system,sans-serif;text-align:center;padding:80px 20px;color:#1d1d1f">
  <p>이 페이지는 더 이상 제공되지 않습니다.</p>
  <p><a href="/">핸디핸드 홈으로 이동</a></p>
</body>
</html>`;

export function middleware(request: NextRequest) {
  if (isLegacyShopUrl(request)) {
    return new NextResponse(GONE_HTML, {
      status: 410,
      headers: { "content-type": "text/html; charset=utf-8" },
    });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
