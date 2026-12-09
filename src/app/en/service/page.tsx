import type { Metadata } from "next";
import ServiceClient from "./ServiceClient";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services | HANDYHAND",
  description:
    "Pick only the services you need — product development, consulting, manufacturing, production, and crowdfunding support, all from HANDYHAND.",
  path: "/en/service",
  alternatePath: "/service",
});

export default function ServicePage() {
  return <ServiceClient />;
}
