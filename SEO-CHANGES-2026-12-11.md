# SEO/GEO 개선 작업 — 2026-12-11

피클이 이미 해둔 sitemap, robots.txt AI 봇 규칙, llms.txt, 메타태그, OG는 전부 유지했습니다. 아래는 이번에 새로 바뀐 부분입니다. 빌드(`npm run build`) 에러 없이 통과했고, `firebase deploy`/`git push`는 하지 않았습니다 — 검토 후 알려주시면 배포하겠습니다.

## 사전 확인: 렌더링 방식

Next.js App Router. `page.tsx`가 `"use client"`라도 **첫 로딩은 서버에서 렌더링**됩니다 — 크롤러가 받는 원본 HTML에는 `useState`의 **초기값**이 그대로 찍힙니다(`useEffect` 이후 값이 아님). 그래서 카운터가 0으로 보이는 문제가 있었던 것이고, 이번 수정 전부 "초기 HTML에 최종값이 들어가는지"를 로컬 프로덕션 빌드(`next build` + `next start`)로 실제 HTML을 떠서 확인했습니다.

---

## [1] JSON-LD 구조화 데이터

**이미 충족되어 있던 부분 (손대지 않음):**
- 홈(`/`, `/en`)의 Organization + WebSite — `src/lib/seo.ts`의 `siteJsonLd()`가 `src/app/layout.tsx`에서 **사이트 전체에 한 번만** 삽입되어 있고, 회사명·2013년 창업·주소·전화·이메일·로고·중국 광둥 사무소/공장 정보가 이미 다 들어 있습니다. `/en`에도 같은 `layout.tsx`를 통해 동일하게 적용됩니다.
- `/service`, `/en/service`의 Service 스키마 — 위와 같은 `siteJsonLd()`에 `hasOfferCatalog`로 10개 서비스 항목이 이미 포함되어 있습니다. **별도로 페이지마다 다시 추가하지 않았습니다** — Organization/Service를 페이지마다 중복 선언하면 schema.org 기준으로 중복/스팸처럼 보일 수 있어서, 피클이 이미 만들어둔 `@id` 참조 방식(사이트 단위 1회 선언)을 그대로 따랐습니다. 혹시 "/service에 별도 Service 블록이 꼭 있어야 한다"고 생각하시면 말씀해 주세요 — 다시 작업하겠습니다.
- `/process/*` 공정 페이지 — 기존 4개 KR 페이지는 이미 `serviceJsonLd` + `faqPageJsonLd` + `breadcrumbJsonLd`를 쓰고 있었습니다. 새로 만든 EN 페이지들도 동일하게 적용했습니다(아래 [4] 참고).

**이번에 새로 추가한 것:**
- `/service`, `/en/service`에 **FAQPage** 스키마를 추가했습니다. 화면에 실제로 보이는 FAQ 10개(KR/EN 각각)와 **텍스트가 100% 일치**하도록, FAQ 데이터를 `src/app/service/faqs.ts` / `src/app/en/service/faqs.ts`라는 공용 파일로 분리하고 화면(`ServiceClient.tsx`)과 JSON-LD(`page.tsx`)가 같은 배열을 가져다 씁니다. (주의: 이 FAQ 배열을 클라이언트 컴포넌트에서 export해서 서버 컴포넌트가 바로 가져다 쓰면 빌드가 깨집니다 — Next.js가 `"use client"` 파일의 모든 export를 클라이언트 참조로 감싸기 때문입니다. 그래서 일반 모듈로 분리했습니다.)

**검증:** 로컬 프로덕션 서버를 띄워 `/`, `/en`, `/service`, `/en/service`, `/process/die-casting`, `/en/process/die-casting`의 `<script type="application/ld+json">` 블록을 전부 추출해 `json.loads()`로 문법 검증 — 전부 유효합니다.

---

## [2] 실적 카운터 0 문제

**찾은 목표 숫자** (KR/EN 동일):
- 제품개발 경력(Product Dev. Experience): **40**
- 누적 개발 제품(Products Developed): **300**
- 국내외 협력 브랜드사(Partner Brands): **30**

`src/app/page.tsx`, `src/app/en/page.tsx`의 세 카운터 모두 `useState(0)` → `useState(target)`로 바꿔서 초기 HTML에 바로 최종값(`40년+`, `300+`, `30+`)이 찍히게 했습니다.

**추가로 발견해서 같이 고친 문제:** 원래 코드는 화면에 스크롤되어 보이는 순간 숫자를 다시 0부터 세어 올라가는 애니메이션이었습니다. 초기값을 최종값으로 바꾸면 이 로직이 **"40년+"로 떠 있다가 스크롤하면 다시 1, 2, 3...으로 깜빡이며 떨어지는"** 눈에 보이는 버그가 생깁니다. 숫자를 다시 세는 방식 대신, 텍스트는 항상 최종값으로 고정하고 스크롤 시 **페이드인(opacity+위치 전환)만** 재생하도록 바꿨습니다 — "애니메이션 유지" 요청과 "초기 HTML에 최종값" 요청을 동시에 만족시키면서 깜빡임 버그는 없앴습니다.

---

## [3] 중복 콘텐츠 정리

- **서비스 키워드 마르키(제품기획·설계·금형 제작·…)**: 정방향/역방향 두 줄이 각각 같은 12개 키워드를 5번씩 반복합니다. 이건 버그가 아니라 무한 스크롤 애니메이션을 매끄럽게 만들기 위한 의도된 구조라서 반복 자체를 없애면 애니메이션이 끊깁니다. 대신 두 마르키 모두 `aria-hidden="true"`를 추가해 **스크린리더·크롤러의 텍스트 추출 대상에서 제외**했습니다(장식용이고, 바로 아래 "서비스" 섹션에 같은 내용이 설명과 함께 이미 있습니다). 참고로 이건 기존 접근성 문제이기도 했습니다(스크린리더가 같은 단어를 60번 읽어주는 문제) — 같이 해결됐습니다.

- **"AI 제조방법 분석" 섹션 2회 렌더링**: 원인을 찾았습니다 — 데스크톱용(`hidden lg:block`, 01/02/03 업로드 단계 포함)과 모바일용(`AiAnalysisMobileIntro` 컴포넌트, `lg:hidden`, 업로드 단계 없음) 두 블록이 **항상 둘 다 DOM에 존재**하고 CSS로만 화면 노출을 전환하고 있었습니다. 텍스트 기반 크롤러는 CSS를 안 보니 똑같은 제목·설명이 2번 보이는 것이었습니다. 수정: 제목·설명·3단계 목록·CTA 버튼을 **항상 보이는 블록 하나**로 통합하고, 데스크톱/모바일 차이는 데모 애니메이션 위젯(`AiDemoAnimation` ↔ `ScaledAiDemo`)만 바꾸는 걸로 줄였습니다. 이제 쓸모없어진 `AiAnalysisMobileIntro` 함수는 삭제했습니다. KR/EN 둘 다 동일하게 수정.

- **빈 이미지 alt 텍스트 / 한국어 alt → 영어**: 말씀하신 "제품 사진" 사례를 정확히 찾았습니다 — `src/components/PortfolioImageSlider.tsx`가 모든 포트폴리오 이미지의 alt를 `"... 제품 사진"`으로 하드코딩하고 있었고, 이 컴포넌트를 `/en`, `/en/portfolio`에서도 그대로 쓰고 있어서 영문 페이지에 한국어 alt가 섞여 있었습니다. `lang` prop(`"ko"`(기본) | `"en"`)을 추가해 영문 페이지 3곳에 `lang="en"`을 넘겨 `"... product photo N"`으로 나오게 했습니다. 한국어 페이지는 동작 변화 없습니다.
  - 그 외 EN 페이지의 `alt=""` 는 전부 전체화면 히어로 배경 이미지(바로 위에 실제 제목 텍스트가 겹쳐 있는 장식용 이미지)였습니다 — 이건 의도적으로 비워두는 게 접근성 정석(배경 이미지에 설명을 넣으면 오히려 중복)이라 그대로 뒀습니다.

- **twitter:card → summary_large_image**: 하드코딩된 곳 3곳을 전부 찾아 변경했습니다 — `src/lib/seo.ts`의 `pageMetadata()`(대부분 페이지가 이걸 씀), `src/app/layout.tsx`의 홈 전용 메타데이터, `src/app/handyworks/layout.tsx`의 HANDYWORKS 소개 페이지. 5개 페이지에서 렌더링된 HTML로 `summary_large_image` 확인했습니다.

---

## [4] 영문 공정 페이지 4개 추가

새 페이지 (기존 KR `/process/*` 구조·FAQ 개수·JSON-LD 구조를 그대로 따르되, 해외 B2B 바이어 대상 자연스러운 영어로 다시 쓴 것 — 직역 아님):
- `/en/process/injection-molding`
- `/en/process/die-casting`
- `/en/process/silicone-mold`
- `/en/process/cnc-machining`

수치(MOQ 기준, 금액대, 공차, 납기, 몰드 수명 등)는 KR 원문과 **동일하게** 유지했습니다 — 환율로 USD 변환하지 않고 원화(₩) 그대로 둬서, 근거 없는 환율을 새로 만들어내지 않았습니다.

구조상 이유로 **새 컴포넌트 `src/components/ProcessLandingEn.tsx`를 만들었습니다** — 기존 `ProcessLanding.tsx`가 네비게이션·버튼 문구 등을 한국어로 JSX에 직접 박아둬서, 그대로 재사용하면 영문 페이지에 한국어 네비게이션이 섞이게 됩니다. 사이트에 이미 있는 KR/EN 분리 패턴(공용 i18n 없이 페이지별로 완전히 분리 관리)과 일치하는 방식입니다.

**hreflang**: 기존 4개 KR `/process/*` 페이지는 지금까지 **영문 버전이 없어서 hreflang이 전혀 안 찍히고 있었습니다**(이건 확인된 사실입니다 — `pageMetadata()`에 `alternatePath`가 없었습니다). 이번에 KR 쪽에 `alternatePath` 추가 + EN 쪽 신규 생성으로 양쪽 다 `ko`/`en`/`x-default` hreflang이 나오는 걸 실제 렌더링된 HTML로 확인했습니다.

> 참고로 확인해보니, "현재 `/en` 페이지에는 HTML hreflang이 없다"는 말씀은 `/en/about`, `/en/service`, `/en/portfolio`, `/en/process`, `/en/ai-analysis`, `/en`(홈) 자체에는 **해당하지 않았습니다** — 이 페이지들은 이미 `pageMetadata()`에 `alternatePath`가 제대로 들어가 있어서 hreflang이 정상 출력되고 있었습니다(실제 HTML로 확인). 실제 공백은 영문판이 아예 없던 이 4개 공정 페이지였고, 이번 작업으로 메워졌습니다.
> 추가로 사소하지만 알아두실 점: Next.js Metadata API가 `hreflang` 속성을 HTML에 `hrefLang`(대문자 L)으로 출력합니다. 이건 Next.js 프레임워크 자체의 기본 동작이라 설정으로 못 바꾸고, 표준 HTML 파서는 대소문자를 구분하지 않아 문제 없지만, 아주 단순한 정규식 기반 크롤러는 놓칠 수도 있습니다. 사이트 전체(피클이 만든 기존 페이지 포함)에 똑같이 적용되는 프레임워크 동작이라 이번 작업에서 따로 고치지 않았습니다.

**sitemap.ts**: 4개 공정 항목에 `en:` URL 추가(hreflang 포함).
**`/en/process`**: KR의 `TOPIC_GUIDES` 섹션과 동일한 블록을 영문으로 추가해 4개 신규 페이지로 링크.

---

## [5] "한국 설계 + 중국 자체 양산" 메시지 강화

- **EN 히어로 서브카피** (`src/app/en/page.tsx`): "The most reliable way to turn an idea into a real product." → "Design and engineering in Korea, mass production at our own office and factory in Guangdong, China — one team handles your product start to finish."
- **EN "Start to finish" 섹션**: "Everything you need, from planning to a finished product — all with HANDYHAND." → "Our Korea-based team plans and engineers your product, then runs production at our own office and factory in Guangdong, China — one team, start to finish."
- **KR 메인 히어로 서브카피** (`src/app/page.tsx`): "아이디어가 제품이 되는 가장 확실한 방법." → "기획·설계는 한국에서, 양산은 중국 광둥성 자체 사무소·공장에서. 한 팀이 처음부터 끝까지 책임집니다."
- **EN meta description** (`src/app/en/layout.tsx`): 같은 메시지로 다듬음.
- **llms.txt**: 최상단 요약 문단에 같은 메시지를 반영하고, 공정 가이드 링크 옆에 각 EN 페이지 링크를 추가.

---

## 확신 없는 부분 / TODO

없습니다. 이번 작업에서 사용한 회사 정보(주소, 전화, 이메일, 창업일, 중국 사무소/공장 등)는 모두 기존 `src/lib/seo.ts`의 `COMPANY`/`siteJsonLd()`와 화면에 이미 있던 문구에서만 가져왔고, 새로 지어낸 숫자나 정보는 없습니다.

## 배포 전 확인해주실 점

1. `/service`, `/en/service`에 별도 Service 스키마를 추가하지 않은 판단(이미 사이트 전역에 있음) — 괜찮으신지.
2. KR/EN 히어로·"Start to finish" 문구가 원하시는 톤인지 (존댓말/격식 유지했습니다).
3. 영문 공정 페이지 4개 — 숫자가 KR 원문과 일치하는지 한 번 더 봐주시면 좋습니다(제가 직접 다시 대조했지만, 금액·공차 등 숫자는 사람이 한 번 더 보는 게 안전합니다).

## 추가 수정: "자체 공장" → "자체 사무소 + 파트너 공장 관리" 표현 정정

작업 중 사이트 안에 중국 광둥 생산 현장을 설명하는 표현이 두 갈래로 갈려 있는 걸 발견했습니다 — 일부는 "자체 사무소와 공장"(소유처럼 보이는 표현), 일부는 "파트너 공장을 직접 관리"(관리처럼 보이는 표현). 여쭤보니 실제로는 **"자체 사무소 + 파트너 공장을 직접 관리"** 구조가 맞다고 확인해주셔서, 아래 6곳을 전부 이 기준으로 통일했습니다(제가 이번에 새로 쓴 문구 5곳 + 피클이 이미 써둔 기존 문구 2곳 포함):

- `src/app/page.tsx` — KR 메인 히어로 서브카피
- `src/app/en/page.tsx` — EN 히어로 서브카피, "Start to finish" 섹션 서브카피
- `src/app/en/layout.tsx` — EN meta description
- `src/app/service/faqs.ts`, `src/app/en/service/faqs.ts` — "해외(중국) 생산 시 품질관리는?" FAQ 답변(화면 + FAQPage JSON-LD 공통, 기존 피클 작성분)
- `src/lib/seo.ts` — Organization 설명, "제조 소싱 & 관리 대행" 서비스 설명(사이트 전역 JSON-LD, 기존 피클 작성분)
- `public/llms.txt` — 상단 요약(KR/EN), "제조 소싱 & 관리 대행" 항목

새로 만든 영문 공정 페이지(예: silicone-mold)는 처음부터 "our partner factory in Guangdong, China"로 정확히 썼어서 수정하지 않았습니다. `src/components/ProcessLanding.tsx`의 기존 신뢰요소 섹션("중국 광둥 생산 라인을 직접 관리하며")도 이미 정확한 표현이라 그대로 뒀습니다.

## 변경된 파일 목록

```
신규:
  src/app/en/process/injection-molding/page.tsx
  src/app/en/process/die-casting/page.tsx
  src/app/en/process/silicone-mold/page.tsx
  src/app/en/process/cnc-machining/page.tsx
  src/components/ProcessLandingEn.tsx
  src/app/service/faqs.ts
  src/app/en/service/faqs.ts

수정:
  src/app/page.tsx                 (카운터, AI분석 중복, 마르키 aria-hidden, 히어로 문구)
  src/app/en/page.tsx               (위와 동일 + 영문 메시지 강화)
  src/app/layout.tsx                (twitter:card)
  src/app/en/layout.tsx             (meta description)
  src/app/handyworks/layout.tsx     (twitter:card)
  src/lib/seo.ts                    (twitter:card)
  src/app/service/page.tsx          (FAQPage JSON-LD)
  src/app/en/service/page.tsx       (FAQPage JSON-LD)
  src/app/service/ServiceClient.tsx (FAQS를 별도 파일로 분리)
  src/app/en/service/ServiceClient.tsx (동일)
  src/app/en/portfolio/PortfolioClient.tsx (alt lang="en")
  src/components/PortfolioImageSlider.tsx  (lang prop 추가)
  src/app/process/{injection-molding,die-casting,silicone-mold,cnc-machining}/page.tsx (alternatePath 추가)
  src/app/en/process/ProcessClient.tsx (TOPIC_GUIDES 섹션 추가)
  src/app/sitemap.ts                (EN 공정 URL 4개 추가)
  public/llms.txt                   (메시지 강화, EN 링크 추가)
```

## 빌드 확인

`npx tsc --noEmit` 통과, `npx eslint`(변경 파일 전체) 통과, `rm -rf .next && npm run build` 통과. `firebase deploy`/`git push`는 하지 않았습니다.
