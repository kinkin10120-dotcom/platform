import type { Metadata } from "next";

/**
 * Search engine (SEO) 공통 설정.
 *
 * - 사이트 기본 URL: `metadataBase`(src/app/layout.tsx)와 canonical/sitemap에서 함께 사용합니다.
 * - 회사 정보: JSON-LD 구조화 데이터와 각 페이지 description의 단일 출처(single source of truth)입니다.
 *   회사 정보가 바뀌면 이 파일만 수정하면 됩니다.
 */

export const SITE_URL = "https://handyhand.co.kr";
export const SITE_NAME = "HANDYHAND";
export const SITE_NAME_KO = "주식회사 핸디핸드";

export const COMPANY = {
  name: SITE_NAME_KO,
  nameEn: SITE_NAME,
  ceo: "최형준",
  businessNumber: "128-87-00105",
  mailOrderNumber: "2020-고양덕양구-1900",
  phone: "070-8835-2311",
  phoneIntl: "+82-70-8835-2311",
  email: "handyhand91@naver.com",
  address: {
    street: "삼원로 63, 고양아크비즈지식산업센터 F804호",
    locality: "고양시 덕양구",
    region: "경기도",
    country: "KR",
  },
  slogan: "아이디어에서 완제품까지",
  // 주의: 사이트 내 표기가 달라(기업소개: 2013년 설립 / 핵심역량: 2005년 홍콩 설립)
  // foundingDate는 JSON-LD에 넣지 않았습니다. 확정되면 이 파일에 추가하세요.
  description:
    "제품기획·디자인·기구설계·시제품·금형·사출·양산·OEM/ODM까지 한 번에 수행하는 제품개발 전문기업입니다. 2005년부터 글로벌 파트너와 함께해왔습니다.",
} as const;

const OG_IMAGE = {
  url: "/og-image.png",
  width: 1080,
  height: 1080,
  alt: `${SITE_NAME} - ${COMPANY.slogan}`,
};

/**
 * 공개 마케팅 페이지용 metadata를 만듭니다.
 *
 * 각 페이지(page.tsx)가 `"use client"`이므로 페이지 단위 metadata를 export할 수 없어,
 * 같은 경로의 `layout.tsx`에서 이 함수를 사용합니다. (레이아웃은 children을 그대로 렌더링하므로
 * 기존 UI·DOM 구조에는 변화가 없습니다.)
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  /** 검색 결과에 노출될 페이지 제목 (브랜드명 포함 권장) */
  title: string;
  /** 80~155자 내외의 페이지 설명 */
  description: string;
  /** canonical 경로. `metadataBase` 기준 상대 경로 (예: "/about") */
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: "ko_KR",
      type: "website",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/** Organization / WebSite / Service 구조화 데이터 (schema.org, JSON-LD) */
export const siteStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: COMPANY.name,
      legalName: COMPANY.name,
      alternateName: [COMPANY.nameEn, "핸디핸드"],
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
      image: `${SITE_URL}/og-image.png`,
      description: COMPANY.description,
      slogan: COMPANY.slogan,
      taxID: COMPANY.businessNumber,
      telephone: COMPANY.phoneIntl,
      email: COMPANY.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: COMPANY.address.street,
        addressLocality: COMPANY.address.locality,
        addressRegion: COMPANY.address.region,
        addressCountry: COMPANY.address.country,
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: COMPANY.phoneIntl,
          email: COMPANY.email,
          areaServed: "KR",
          availableLanguage: ["ko", "en"],
        },
      ],
      knowsAbout: [
        "제품개발",
        "제품기획",
        "기구설계",
        "시제품 제작",
        "금형",
        "사출",
        "양산",
        "OEM/ODM",
        "제조 컨설팅",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      alternateName: COMPANY.name,
      inLanguage: "ko-KR",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Service",
      "@id": `${SITE_URL}/#service`,
      name: "원스톱 제품개발 (제품기획·기구설계·시제품·금형·사출·양산·OEM/ODM)",
      serviceType: "제품 개발 및 제조 (OEM/ODM)",
      description:
        "제품기획, 제품디자인, 기구설계, 시제품 제작, 금형, 사출, 양산, 패키징, 납품까지 한 번에 진행하는 원스톱 제품개발 서비스입니다. 국내·해외(중국·베트남) 공장 소싱과 OEM/ODM 생산 관리까지 직접 수행합니다.",
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "Country", name: "대한민국" },
        { "@type": "Country", name: "Worldwide" },
      ],
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: `${SITE_URL}/contact`,
        servicePhone: COMPANY.phoneIntl,
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "제품개발 서비스",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "제품기획" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "제품디자인" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "기구설계" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "시제품 제작" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "금형 제작" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "사출" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "양산" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "OEM/ODM" } },
          {
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: "제조 소싱 및 생산 관리" },
          },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "제조 컨설팅" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "크라우드펀딩 런칭" } },
        ],
      },
    },
  ],
};
