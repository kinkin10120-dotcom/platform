import { serializeJsonLd } from "@/lib/seo";

/**
 * JSON-LD 구조화 데이터를 페이지에 삽입한다. 서버 컴포넌트에서만 쓴다.
 * 값은 src/lib/seo.ts의 siteJsonLd()처럼 신뢰할 수 있는 내부 데이터만 넘긴다.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // serializeJsonLd()가 "<"를 이스케이프하므로 스크립트 조기 종료 위험이 없다.
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
