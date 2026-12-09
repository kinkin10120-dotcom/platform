import type { Metadata } from "next";
import AboutClient from "./AboutClient";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us | HANDYHAND",
  description:
    "Meet HANDYHAND, a manufacturing partner that has built hundreds of products since 2013 — one-stop product development, a global network, and our own in-house brands.",
  path: "/en/about",
  alternatePath: "/about",
});

export default function AboutPage() {
  return <AboutClient />;
}
