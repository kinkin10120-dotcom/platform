import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "HANDYHAND | From Idea to Finished Product",
  description:
    "HANDYHAND designs and engineers products in Korea, then mass-produces them through partner factories in Guangdong, China directly managed by our own on-site office — one team, start to finish, since 2013.",
  path: "/en",
  alternatePath: "/",
});

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
