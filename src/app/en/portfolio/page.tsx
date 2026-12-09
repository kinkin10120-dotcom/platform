import type { Metadata } from "next";
import PortfolioClient from "./PortfolioClient";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Portfolio | HANDYHAND",
  description:
    "From client projects to our own in-house brands — see what HANDYHAND has built, from development through production and delivery.",
  path: "/en/portfolio",
  alternatePath: "/portfolio",
});

export default function PortfolioPage() {
  return <PortfolioClient />;
}
