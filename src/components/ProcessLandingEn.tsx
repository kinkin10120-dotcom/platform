"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Mail, ChevronDown, ArrowRight } from "lucide-react";
import { QuoteModal } from "@/components/QuoteModal";
import { ContactModal } from "@/components/ContactModal";

/**
 * src/components/ProcessLanding.tsx의 영문 버전. src/app/en/page.tsx 상단 주석과 같은 이유로
 * 별도 파일로 관리한다(자동 동기화 없음) — ProcessLanding.tsx는 내비·버튼·신뢰요소·푸터 문구가
 * 한국어로 하드코딩돼 있어 영문 페이지에 그대로 재사용할 수 없다.
 */

const NAV_LINKS = [
  { href: "/en/about", label: "About" },
  { href: "/en/service", label: "Services" },
  { href: "/en/process", label: "Process" },
  { href: "/en/portfolio", label: "Portfolio" },
  { href: "/en/ai-analysis", label: "AI Analysis" },
];

type TableBlock = {
  kind: "table";
  eyebrow: string;
  title: string;
  intro?: string;
  columns: string[];
  rows: string[][];
  note?: string;
};

type CardsBlock = {
  kind: "cards";
  eyebrow: string;
  title: string;
  intro?: string;
  items: { title: string; body: string }[];
  note?: string;
};

type StepsBlock = {
  kind: "steps";
  eyebrow: string;
  title: string;
  intro?: string;
  items: { title: string; body: string }[];
  note?: string;
};

type ImageBlock = {
  kind: "image";
  eyebrow: string;
  title: string;
  intro?: string;
  items: { src: string; alt: string; caption: string }[];
  note?: string;
};

export type LandingBlock = TableBlock | CardsBlock | StepsBlock | ImageBlock;

export type ProcessLandingData = {
  eyebrow: string;
  h1: string;
  heroImage: string;
  heroAlt?: string;
  heroSub: string;
  answer: string;
  answerPoints: string[];
  /** Highlighted quote-terms note shown right under the short-answer card. */
  disclaimer?: string;
  blocks: LandingBlock[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  related: { href: string; label: string; desc: string }[];
  ctaTitle: string;
  ctaBody: string;
};

function Eyebrow({ children, light = false }: { children: string; light?: boolean }) {
  return (
    <p
      className={`mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest ${
        light ? "text-[#F1CE00]" : "text-[#1d1d1f]"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${light ? "bg-[#F1CE00]" : "bg-[#F1CE00]"}`} />
      {children}
    </p>
  );
}

function TableBlockView({ block }: { block: TableBlock }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/5 bg-white sm:rounded-3xl">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-sm">
          <thead>
            <tr className="bg-[#f5f5f7]">
              {block.columns.map((column) => (
                <th
                  key={column}
                  className="whitespace-nowrap px-4 py-3 text-xs font-semibold text-[#1d1d1f] sm:px-5"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex} className="border-t border-black/5">
                {row.map((cell, cellIndex) => (
                  <td
                    key={cellIndex}
                    className={`px-4 py-3 align-top text-[13px] leading-relaxed sm:px-5 sm:text-sm ${
                      cellIndex === 0 ? "font-medium text-[#1d1d1f]" : "text-[#4a4a4c]"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {block.note && (
        <p className="border-t border-black/5 bg-white px-4 py-3 text-xs leading-relaxed text-[#86868b] sm:px-5">
          {block.note}
        </p>
      )}
    </div>
  );
}

function CardsBlockView({ block }: { block: CardsBlock }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
      {block.items.map((item) => (
        <div key={item.title} className="rounded-2xl border border-black/5 bg-white p-5 sm:rounded-3xl sm:p-6">
          <span className="mb-4 block h-1 w-8 rounded-full bg-[#F1CE00]" />
          <h3 className="mb-2 text-base font-bold text-[#1d1d1f]">{item.title}</h3>
          <p className="text-sm leading-relaxed text-[#4a4a4c]">{item.body}</p>
        </div>
      ))}
    </div>
  );
}

function ImagesBlockView({ block }: { block: ImageBlock }) {
  const cols =
    block.items.length === 1
      ? "grid-cols-1"
      : block.items.length === 2
        ? "grid-cols-1 sm:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid gap-4 ${cols}`}>
      {block.items.map((item) => (
        <figure key={item.src} className="m-0">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-black/5 bg-[#f5f5f7] sm:rounded-3xl">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <figcaption className="mt-3 px-1 text-xs leading-relaxed text-[#86868b] sm:text-[13px]">
            {item.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function StepsBlockView({ block }: { block: StepsBlock }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/5 bg-white sm:rounded-3xl">
      {block.items.map((item, index) => (
        <div
          key={item.title}
          className={`flex gap-4 px-5 py-5 sm:px-6 ${index > 0 ? "border-t border-black/5" : ""}`}
        >
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1d1d1f] text-[11px] font-bold text-[#F1CE00]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="min-w-0">
            <h3 className="mb-1 text-sm font-bold text-[#1d1d1f] sm:text-base">{item.title}</h3>
            <p className="text-sm leading-relaxed text-[#4a4a4c]">{item.body}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProcessLandingEn({ data }: { data: ProcessLandingData }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-[calc(1rem+env(safe-area-inset-top))] z-50 w-full px-4 sm:px-8 [transform:translateZ(0)] [will-change:transform]">
        <div className="mx-auto max-w-4xl">
          <div className="flex items-center justify-between rounded-full border border-white/15 bg-black/70 px-5 py-2.5 backdrop-blur-xl">
            <Link href="/en">
              <Image src="/logo.png" alt="HANDYHAND" width={705} height={144} className="h-4 w-auto sm:h-5" />
            </Link>
            <div className="hidden items-center gap-5 lg:flex">
              {NAV_LINKS.map((item) =>
                item.href === "/en/process" ? (
                  <Link key={item.href} href={item.href} className="flex items-center gap-1.5 text-sm font-medium text-white">
                    <span className="h-1 w-1 rounded-full bg-[#F1CE00]" />
                    {item.label}
                  </Link>
                ) : (
                  <Link key={item.href} href={item.href} className="whitespace-nowrap text-sm text-white/55 transition hover:text-white">
                    {item.label}
                  </Link>
                )
              )}
            </div>
            <div className="flex items-center gap-1.5">
              <Link
                href="/handyworks"
                className="hidden min-w-[126px] text-center rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-black transition hover:bg-white/90 lg:block"
              >
                HANDYWORKS ↗
              </Link>
              <button
                onClick={() => setQuoteOpen(true)}
                className="hidden rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-black transition hover:bg-white/90 lg:block"
              >
                Get a Quote
              </button>
              <button
                onClick={() => setMobileMenuOpen((value) => !value)}
                aria-label="Open menu"
                className="flex h-8 w-8 items-center justify-center rounded-full text-white transition hover:bg-white/10 lg:hidden"
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>

          {mobileMenuOpen && (
            <div
              className="mt-2 overflow-hidden rounded-3xl border border-white/15 bg-black/90 p-2 backdrop-blur-xl lg:hidden"
              style={{ animation: "menuFadeIn 0.2s ease forwards" }}
            >
              {[...NAV_LINKS, { href: "/handyworks", label: "HANDYWORKS ↗" }].map((item, index, array) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3.5 text-sm transition hover:bg-white/10 hover:text-white ${
                    index < array.length - 1 ? "border-b border-white/[0.06]" : ""
                  } ${item.href === "/en/process" ? "text-white" : "text-white/70"}`}
                >
                  <span className="text-xs font-medium text-white/25">{String(index + 1).padStart(2, "0")}</span>
                  <span>{item.label}</span>
                  {item.href === "/en/process" && <span className="ml-auto h-1 w-1 rounded-full bg-[#F1CE00]" />}
                </Link>
              ))}
              <div className="mt-1 border-t border-white/10 pt-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setQuoteOpen(true);
                  }}
                  className="block w-full rounded-2xl bg-white px-4 py-3 text-center text-sm font-semibold text-black transition hover:bg-white/90"
                >
                  Get a Quote
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Floating contact button */}
      <button
        onClick={() => setContactOpen(true)}
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-white px-4 py-3 text-xs font-semibold text-black shadow-lg transition hover:bg-white/90 hover:shadow-xl"
      >
        <Mail size={15} />
        Contact Us
      </button>

      {/* Hero */}
      <section className="relative flex min-h-[58vh] flex-col items-center justify-center overflow-hidden bg-[#1d1d1f] px-6 pb-28 pt-40 text-center sm:min-h-[60vh] sm:pb-32">
        <Image src={data.heroImage} alt={data.heroAlt ?? ""} fill priority sizes="100vw" className="object-cover opacity-90" />
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(29,29,31,0.45) 0%, rgba(29,29,31,0.55) 45%, #1d1d1f 100%)",
          }}
        />
        <div className="relative max-w-3xl">
          <Eyebrow light>{data.eyebrow}</Eyebrow>
          <h1 className="mb-5 text-[26px] font-bold leading-snug text-white sm:text-4xl sm:leading-tight">
            {data.h1}
          </h1>
          <p className="mx-auto max-w-xl text-sm leading-relaxed text-white/55 sm:text-base">{data.heroSub}</p>
        </div>
      </section>

      {/* Answer box — relative(+z-10) so it draws in the same stacking layer as the hero
          instead of being covered by it (see ProcessLanding.tsx for the original fix note). */}
      <section className="relative z-10 px-5 sm:px-6">
        <div className="mx-auto -mt-16 max-w-4xl rounded-3xl border border-black/5 bg-white p-6 shadow-[0_10px_40px_-14px_rgba(0,0,0,0.18)] sm:-mt-20 sm:p-9">
          <Eyebrow>Short Answer</Eyebrow>
          <p className="text-[17px] font-semibold leading-relaxed text-[#1d1d1f] sm:text-xl">{data.answer}</p>
          <ul className="mt-5 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6">
            {data.answerPoints.map((point) => (
              <li key={point} className="flex gap-2 text-[13px] leading-relaxed text-[#4a4a4c] sm:text-sm">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#1d1d1f]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
        {data.disclaimer && (
          <div className="mx-auto mt-3 max-w-4xl rounded-2xl border border-[#F1CE00]/50 bg-[#FFF8E1] px-5 py-4 sm:px-6">
            <p className="flex flex-col gap-1.5 text-[13px] leading-relaxed text-[#1d1d1f] sm:flex-row sm:items-start sm:gap-2.5 sm:text-sm">
              <span className="inline-flex w-fit shrink-0 items-center rounded-full bg-[#F1CE00] px-2.5 py-0.5 text-[11px] font-bold text-black">
                Note
              </span>
              <span className="font-semibold">{data.disclaimer}</span>
            </p>
          </div>
        )}
      </section>

      {/* Decision-criteria blocks */}
      {data.blocks.map((block, blockIndex) => (
        <section
          key={block.title}
          className={`px-5 py-12 sm:px-6 sm:py-16 ${blockIndex % 2 === 0 ? "bg-white" : "bg-[#f5f5f7]"}`}
        >
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 max-w-3xl sm:mb-8">
              <Eyebrow>{block.eyebrow}</Eyebrow>
              <h2 className="mb-2 text-[22px] font-bold leading-snug text-[#1d1d1f] sm:text-3xl">{block.title}</h2>
              {block.intro && (
                <p className="text-sm leading-relaxed text-[#86868b] sm:text-base">{block.intro}</p>
              )}
            </div>
            {block.kind === "table" && <TableBlockView block={block} />}
            {block.kind === "cards" && <CardsBlockView block={block} />}
            {block.kind === "steps" && <StepsBlockView block={block} />}
            {block.kind === "image" && <ImagesBlockView block={block} />}
            {"note" in block && block.note && block.kind !== "table" && (
              <p className="mt-4 text-xs leading-relaxed text-[#86868b]">{block.note}</p>
            )}
          </div>
        </section>
      ))}

      {/* Trust / E-E-A-T */}
      <section className="bg-[#1d1d1f] px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 sm:items-center sm:gap-10">
          <div>
            <Eyebrow light>Who&apos;s behind this</Eyebrow>
            <h2 className="mb-4 text-[22px] font-bold leading-snug text-white sm:text-3xl">
              These standards come from 40+ years of engineering experience and 300+ completed projects
            </h2>
            <p className="text-sm leading-relaxed text-white/55 sm:text-base">
              Philip Choi, CEO of our Hong Kong parent company AIM Technology (HK) Co., Ltd. (founded 2005), and
              Hyungjun Choi, CEO of our Korean entity HANDYHAND Co., Ltd. (founded 2013), work out of the same
              office — father and son running the business together. We directly manage production at our
              partner factory in Guangdong, China, verifying mold T1/T2 trials on site ourselves.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: "2005", label: "Hong Kong parent company founded" },
              { value: "2013", label: "Korean entity founded" },
              { value: "300+", label: "Products developed" },
              { value: "40+ yrs", label: "Core team's engineering experience" },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:p-5">
                <p className="text-xl font-bold text-[#F1CE00] sm:text-2xl">{stat.value}</p>
                <p className="mt-1 text-[11px] leading-tight text-white/45 sm:text-xs">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#fafafb] px-5 py-14 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 max-w-3xl sm:mb-8">
            <Eyebrow>FAQ</Eyebrow>
            <h2 className="text-[22px] font-bold text-[#1d1d1f] sm:text-3xl">{data.faqTitle}</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
            {data.faq.map((item, index) => (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border bg-white transition-all sm:rounded-3xl ${
                  openFaq === index ? "border-[#F1CE00]" : "border-[#e5e5e5]"
                }`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="flex w-full items-center gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                >
                  <span className="flex-1 text-sm font-semibold text-[#1d1d1f] sm:text-base">{item.q}</span>
                  <ChevronDown
                    size={16}
                    className={`shrink-0 transition-transform ${
                      openFaq === index ? "rotate-180 text-[#F1CE00]" : "text-[#86868b]"
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="border-t border-[#f0f0f0] px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                    <p className="text-sm leading-relaxed text-[#4a4a4c]">{item.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related links */}
      <section className="bg-white px-5 py-12 sm:px-6 sm:py-16">
        <div className="mx-auto max-w-6xl">
          <Eyebrow>Next step</Eyebrow>
          <h2 className="mb-6 text-[22px] font-bold text-[#1d1d1f] sm:text-3xl">What to check next</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.related.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="group flex flex-col justify-between rounded-2xl border border-black/5 bg-[#f5f5f7] p-5 transition hover:border-black/10 hover:bg-white sm:rounded-3xl"
              >
                <div>
                  <p className="mb-2 flex items-center gap-1.5 text-sm font-bold text-[#1d1d1f]">
                    {link.label}
                    <ArrowRight size={14} className="text-[#86868b] transition group-hover:translate-x-0.5" />
                  </p>
                  <p className="text-xs leading-relaxed text-[#86868b]">{link.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#1d1d1f] px-6 py-20 text-center sm:py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.12) 1.5px, transparent 1.5px)",
            backgroundSize: "26px 26px",
            maskImage: "radial-gradient(ellipse 85% 95% at 50% 50%, black 20%, transparent 85%)",
            WebkitMaskImage: "radial-gradient(ellipse 85% 95% at 50% 50%, black 20%, transparent 85%)",
          }}
        />
        <div className="relative">
          <Eyebrow light>Get Started</Eyebrow>
          <h2 className="mb-4 text-[26px] font-bold text-white sm:text-4xl">{data.ctaTitle}</h2>
          <p className="mb-10 text-sm text-[#86868b] sm:text-base">{data.ctaBody}</p>
          <div className="flex justify-center">
            <div className="inline-flex flex-col gap-3 sm:flex-row">
              <Link
                href="/en/ai-analysis"
                className="rounded-full bg-[#F1CE00] px-8 py-3 text-center text-sm font-semibold text-black transition hover:brightness-95"
              >
                Free AI Drawing Analysis
              </Link>
              <button
                onClick={() => setQuoteOpen(true)}
                className="rounded-full bg-white px-8 py-3 text-center text-sm font-semibold text-black transition hover:bg-white/90"
              >
                Request a Quote
              </button>
              <button
                onClick={() => setContactOpen(true)}
                className="rounded-full border border-white/20 px-8 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/5"
              >
                Contact Us
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-black px-6 py-12 text-center text-xs text-white/30">
        <Image src="/logo.png" alt="HANDYHAND" width={705} height={144} className="mx-auto mb-4 h-5 w-auto" />
        <p className="mt-1 leading-relaxed">
          HANDYHAND Co., Ltd. · CEO Hyungjun Choi · Business Registration No. 128-87-00105
        </p>
        <p className="mt-1 leading-relaxed">
          Mail-Order Business License No. 2020-Goyangdeogyanggu-1900
        </p>
        <p className="mt-1 leading-relaxed">
          F804, Goyang ARC Biz Knowledge Industry Center, 63 Samwon-ro, Deogyang-gu, Goyang-si, Gyeonggi-do, Korea
        </p>
        <p className="mt-1">
          Tel. +82-70-8835-2311 · handyhand91@naver.com
        </p>
        <div className="mt-4 flex items-center justify-center gap-4">
          <Link href="/privacy" className="underline underline-offset-2 transition hover:text-white/60">
            Privacy Policy
          </Link>
          <span>·</span>
          <Link href="/terms" className="underline underline-offset-2 transition hover:text-white/60">
            Terms of Service
          </Link>
        </div>
        <p className="mt-4">© 2026 HANDYHAND. All rights reserved.</p>
      </footer>

      {quoteOpen && <QuoteModal onClose={() => setQuoteOpen(false)} lang="en" />}
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} lang="en" />}
    </div>
  );
}
