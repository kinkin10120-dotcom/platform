import type { Metadata } from "next";
import ProcessClient from "./ProcessClient";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Process | HANDYHAND",
  description:
    "From a single idea to a finished product — see the 9-step process HANDYHAND takes you through, from planning to delivery.",
  path: "/en/process",
  alternatePath: "/process",
});

export default function ProcessPage() {
  return <ProcessClient />;
}
