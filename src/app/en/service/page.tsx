import type { Metadata } from "next";
import ServiceClient from "./ServiceClient";
import { FAQS } from "./faqs";
import { JsonLd } from "@/components/JsonLd";
import { faqPageJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services | HANDYHAND",
  description:
    "Pick only the services you need — product development, consulting, manufacturing, production, and crowdfunding support, all from HANDYHAND.",
  path: "/en/service",
  alternatePath: "/service",
});

// FAQS mirrors the FAQ visible on-screen in ServiceClient.tsx, so the text never drifts apart.
const faqJsonLd = {
  "@context": "https://schema.org",
  "@graph": [faqPageJsonLd(FAQS, "/en/service")],
};

export default function ServicePage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <ServiceClient />
    </>
  );
}
