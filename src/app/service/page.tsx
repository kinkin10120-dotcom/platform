import type { Metadata } from "next";
import ServiceClient from "./ServiceClient";
import { FAQS } from "./faqs";
import { JsonLd } from "@/components/JsonLd";
import { faqPageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "서비스 | HANDYHAND",
  description:
    "올인원 제품화 솔루션부터 제조 컨설팅, HANDYWORKS 플랫폼, 소싱 관리, 브랜딩, 크라우드펀딩까지. 필요한 서비스만 골라 이용하세요.",
  path: "/service",
  alternatePath: "/en/service",
});

// FAQS는 ServiceClient.tsx의 화면에 보이는 FAQ와 같은 배열이므로 텍스트가 어긋나지 않는다.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@graph": [faqPageJsonLd(FAQS, "/service")],
};

export default function ServicePage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <ServiceClient />
    </>
  );
}
