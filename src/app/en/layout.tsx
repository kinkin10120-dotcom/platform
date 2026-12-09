import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "HANDYHAND | From Idea to Finished Product",
  description:
    "HANDYHAND is a Korean product development and manufacturing partner since 2013 — product planning, industrial design, mechanical engineering, mold making and mass production, with our own office and factory in Guangdong, China.",
  path: "/en",
  alternatePath: "/",
});

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
