import type { Metadata } from "next";
import AiAnalysisClient from "./AiAnalysisClient";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "AI Manufacturing Analysis | HANDYHAND",
  description:
    "Upload a drawing and AI analyzes shape, dimensions, material, and manufacturing method for free. Results are automatically linked to your quote request.",
  path: "/en/ai-analysis",
  alternatePath: "/ai-analysis",
});

export default function AiAnalysisPage() {
  return <AiAnalysisClient />;
}
