import type { Metadata } from "next";

/**
 * 사이트 전역 SEO/GEO 상수와 헬퍼.
 *
 * canonical·hreflang·OpenGraph·JSON-LD·llms.txt가 모두 이 파일의 값을 기준으로 만들어진다.
 * 도메인이나 사업자 정보가 바뀌면 여기만 고치면 된다(각 페이지 metadata는 pageMetadata()로 생성).
 */

export const SITE_URL = "https://handyhand.co.kr";
export const SITE_NAME = "HANDYHAND";

const OG_IMAGE = {
  url: "/og-image.png",
  width: 1080,
  height: 1080,
  alt: "HANDYHAND — 아이디어에서 완제품까지",
} as const;

/**
 * 푸터(src/app/page.tsx)·기업소개(/about)·개인정보처리방침(/privacy)·이용약관(/terms)에
 * 표기된 실제 사업자 정보. 구조화 데이터와 llms.txt가 사이트 표기와 어긋나지 않도록 맞춰 둔다.
 */
export const COMPANY = {
  legalName: "주식회사 핸디핸드",
  legalNameEn: "HANDYHAND Co., Ltd.",
  representative: "최형준",
  businessNumber: "128-87-00105",
  mailOrderNumber: "2020-고양덕양구-1900",
  /** 표기용 번호는 070-8835-2311, tel: 링크·구조화 데이터는 국제 표기 */
  telephone: "+82-70-8835-2311",
  telephoneDisplay: "070-8835-2311",
  email: "handyhand91@naver.com",
  foundingDate: "2013-10",
  address: {
    streetAddress: "경기도 고양시 덕양구 삼원로63 고양아크비즈지식산업센터 F804호",
    addressLocality: "고양시 덕양구",
    addressRegion: "경기도",
    addressCountry: "KR",
  },
} as const;

type PageMetaInput = {
  title: string;
  description: string;
  /** 이 페이지의 경로 — canonical로 쓰인다. 예: "/about", "/en/about" */
  path: string;
  /** 반대 언어 페이지 경로 — 있으면 ko/en hreflang을 만든다. 예: "/en/about" 또는 "/about" */
  alternatePath?: string;
  ogImage?: string;
  noindex?: boolean;
};

/**
 * 페이지 metadata를 한 형태로 만든다: canonical + hreflang(ko/en/x-default) +
 * openGraph + twitter를 항상 같은 규칙으로 채운다. "/en" 아래 경로는 자동으로 영문(og:locale en_US)으로 판단한다.
 */
export function pageMetadata({
  title,
  description,
  path,
  alternatePath,
  ogImage,
  noindex,
}: PageMetaInput): Metadata {
  const isEn = path === "/en" || path.startsWith("/en/");
  const koPath = isEn ? alternatePath : path;
  const enPath = isEn ? path : alternatePath;

  const languages: Record<string, string> = {};
  if (koPath) languages.ko = koPath;
  if (enPath) languages.en = enPath;
  if (koPath) languages["x-default"] = koPath;

  const image = ogImage ?? OG_IMAGE.url;

  return {
    title,
    description,
    alternates: { canonical: path, languages },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      images: [{ url: image, width: OG_IMAGE.width, height: OG_IMAGE.height, alt: title }],
      locale: isEn ? "en_US" : "ko_KR",
      alternateLocale: isEn ? "ko_KR" : "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    ...(noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#service`;

/** /service 페이지의 서비스 카탈로그와 같은 순서·이름으로 유지한다. */
const SERVICE_CATALOG: { name: string; description: string; category: string }[] = [
  {
    name: "올인원 제품화 솔루션",
    description:
      "제품기획부터 디자인, 기구설계, PCBA 개발, 금형, 양산, 패키징까지 아이디어 단계에서 판매 준비 완료까지 한 번에 진행합니다.",
    category: "제품 개발",
  },
  {
    name: "제품 디자인",
    description: "파트너 산업디자이너와 함께 외형·CMF 디자인을 턴키로 진행합니다.",
    category: "디자인",
  },
  {
    name: "기구설계",
    description:
      "사출·다이캐스팅 등 제조 공법에 맞춘 양산 가능한 3D 기구설계와 시제품 검증, 금형 제작까지 이어서 진행합니다.",
    category: "기구설계",
  },
  {
    name: "전자제품·PCBA 개발",
    description: "회로 설계부터 PCBA 제작, 소프트웨어 개발과 양산까지 국내외 파트너 네트워크로 대응합니다.",
    category: "전자·PCBA",
  },
  {
    name: "제조 컨설팅",
    description: "제품 구조와 소재 선정, 제조 공법 비교 분석과 원가 절감 전략을 제시합니다.",
    category: "컨설팅",
  },
  {
    name: "제조 소싱 & 관리 대행",
    description:
      "국내외 협력 공장을 직접 발굴하고 품질 검수와 납기 조율까지 전담합니다. 중국 광둥성 자체 사무소의 QC 담당자가 파트너 공장의 생산 전 과정을 관리합니다.",
    category: "금형·양산·소싱",
  },
  {
    name: "브랜딩 패키지",
    description: "패키지 디자인과 와디즈·스마트스토어·쿠팡·자사몰에 맞춘 상세페이지를 제작합니다.",
    category: "브랜딩",
  },
  {
    name: "크라우드펀딩 컨설팅",
    description: "제품 개발부터 와디즈 캠페인 기획, 리워드 구성, 리워드 생산 일정 관리까지 지원합니다.",
    category: "지원사업·펀딩",
  },
  {
    name: "지원사업 연계 제품화",
    description:
      "창업도약패키지·TIPS·R&D 등 정부 지원사업의 사업계획서 마일스톤에 맞춰 제품 개발 산출물과 증빙자료를 관리합니다.",
    category: "지원사업·펀딩",
  },
  {
    name: "HANDYWORKS 실시간 공정관리",
    description:
      "견적·계약·발주·일정·파일을 한 곳에서 공유하는 자체 프로젝트 관리 플랫폼. 간트차트와 진행률, 승인 이력, 주간 리포트를 제공합니다.",
    category: "플랫폼",
  },
];

/**
 * Organization / WebSite / Service 구조화 데이터.
 * src/app/layout.tsx에서 모든 페이지에 한 번 삽입된다(사이트 단위 정보이므로 페이지별로 넣지 않는다).
 */
export function siteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: "핸디핸드",
        alternateName: ["HANDYHAND", COMPANY.legalName, COMPANY.legalNameEn],
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo-handyhand.png`,
        },
        image: `${SITE_URL}${OG_IMAGE.url}`,
        description:
          "2013년 설립된 국내 제품 개발·제조 파트너. 제품기획·디자인·기구설계·PCBA 개발부터 금형·양산·브랜딩까지 원스톱으로 진행하며, 중국 광둥성에 자체 사무소를 두고 파트너 공장의 품질관리를 직접 수행한다.",
        foundingDate: COMPANY.foundingDate,
        founder: { "@type": "Person", name: COMPANY.representative },
        taxID: COMPANY.businessNumber,
        email: COMPANY.email,
        telephone: COMPANY.telephone,
        address: {
          "@type": "PostalAddress",
          streetAddress: COMPANY.address.streetAddress,
          addressLocality: COMPANY.address.addressLocality,
          addressRegion: COMPANY.address.addressRegion,
          addressCountry: COMPANY.address.addressCountry,
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: COMPANY.telephone,
            email: COMPANY.email,
            contactType: "sales",
            areaServed: "KR",
            availableLanguage: ["ko", "en"],
          },
        ],
        areaServed: { "@type": "Country", name: "South Korea" },
        knowsAbout: [
          "제품 개발",
          "기구설계",
          "금형 제작",
          "사출 성형",
          "다이캐스팅",
          "CNC 가공",
          "PCBA 개발",
          "OEM/ODM 생산",
          "크라우드펀딩 제품화",
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: SITE_URL,
        name: SITE_NAME,
        alternateName: "핸디핸드",
        description:
          "제품기획·설계·개발·금형·양산을 한 번에 진행하는 제조 파트너 핸디핸드의 공식 웹사이트.",
        publisher: { "@id": ORGANIZATION_ID },
        inLanguage: ["ko", "en"],
      },
      {
        "@type": "Service",
        "@id": SERVICE_ID,
        name: "제품 개발·제조 원스톱 서비스",
        serviceType: "Product development and contract manufacturing (OEM/ODM)",
        description:
          "아이디어 단계의 제품을 기획·설계·금형·양산·브랜딩까지 책임지고 완제품으로 만드는 원스톱 제품화 서비스.",
        provider: { "@id": ORGANIZATION_ID },
        areaServed: { "@type": "Country", name: "South Korea" },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: `${SITE_URL}/service`,
          servicePhone: COMPANY.telephone,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "HANDYHAND 서비스 카탈로그",
          itemListElement: SERVICE_CATALOG.map((service, index) => ({
            "@type": "Offer",
            position: index + 1,
            itemOffered: {
              "@type": "Service",
              name: service.name,
              description: service.description,
              category: service.category,
              provider: { "@id": ORGANIZATION_ID },
              url: `${SITE_URL}/service`,
            },
          })),
        },
      },
    ],
  };
}

/**
 * 페이지 단위 구조화 데이터 — 공정 랜딩 페이지(/process/*)가 쓰는 Service·FAQPage·BreadcrumbList.
 * 사이트 단위(Organization·WebSite·Service 카탈로그)는 layout.tsx의 siteJsonLd()가 담당하고,
 * 여기서는 그 Organization을 @id로 참조해 중복 선언하지 않는다.
 */
export function serviceJsonLd({
  name,
  serviceType,
  description,
  path,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  return {
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: { "@type": "Country", name: "South Korea" },
    availableLanguage: ["ko", "en"],
  };
}

/** FAQPage 구조화 데이터. 화면에 보이는 FAQ와 질문·답변 문구가 같아야 한다. */
export function faqPageJsonLd(
  faqs: { q: string; a: string }[],
  path: string,
): Record<string, unknown> {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
}

/** BreadcrumbList 구조화 데이터. path는 사이트 루트 기준 경로("/"는 홈). */
export function breadcrumbJsonLd(items: { name: string; path: string }[]): Record<string, unknown> {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

/** `<script type="application/ld+json">` 안에 넣을 문자열. `</script>`로 조기 종료되지 않도록 `<`를 이스케이프한다. */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
