import type { Metadata } from "next";
import ProcessLandingEn, { type ProcessLandingData } from "@/components/ProcessLandingEn";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const PATH = "/en/process/silicone-mold";

/**
 * English version of src/app/process/silicone-mold/page.tsx. Thresholds follow the silicone mold
 * standard fixed on 2026-12-11: about 5 parts per mold as a planning baseline (actual life varies
 * with shape, resin and part size; complex/undercut parts 1–3), parts molded in production-grade
 * injection resins (ABS, PC, PP, TPU), and a 3–20 unit fit. No unit prices are published on the
 * site, so this page describes cost structure and relative levels only.
 */

const FAQ = [
  {
    q: "Can one silicone mold produce 30 units?",
    a: "Yes, but you'll need several molds. A mold yields about 5 parts on average — a planning baseline, since a simple shape lasts longer while undercuts, thin walls or sharp corners can tear one within three. On that baseline, 30 units means six molds, and mold cost becomes the largest line in the total. Past 20 units with reorders expected, compare against an aluminum prototype mold (3–5 weeks) on total cost.",
  },
  {
    q: "Can we make 30 units of a silicone product in low volume?",
    a: "Not through vacuum casting, if the part material itself is silicone. Vacuum casting uses silicone as the mold and fills it with injection resin — the output is ABS, PC, PP, TPU or a similar molding resin. An actual silicone part needs liquid silicone injection (LSR) or compression molding; for low volumes, check mold cost and volume requirements first.",
  },
  {
    q: "What does a run of 30 cost?",
    a: "It varies too much with part size, geometry and post-processing scope to put a number on it up front. Send the drawing, volume, number of colors and painting scope, and we'll break it into master, molds, molding and post-processing. The same 30 units of a palm-sized housing and a case twice that size differ widely, and the mold count changes the total as well. If surface and material aren't the constraint, 3D printing is the cheaper route.",
  },
  {
    q: "Is a ±0.1mm tolerance guaranteed?",
    a: "Not on assembly-critical dimensions. The resin shrinks 0.2–0.5% as it cures, that range isn't consistent, and large-shrinkage resins such as PP or TPU can move 1% or more. We compensate by building shrinkage into the master and keep precision only on functional dimensions. If you need ±0.1mm across the board plus assembly fit, a prototype or production mold is the safer route.",
  },
  {
    q: "Can a mold be reused indefinitely?",
    a: "A silicone mold is a consumable, not a tool steel mold. Once it reaches end of life, you re-cast from the master. How long it lasts depends on storage — direct sunlight, heat, or being stored under pressure will warp it and throw off the next part's dimensions. We store molds flat in dedicated trays, and at the quoting stage we agree on whether molds go to the customer, are discarded, or are reused.",
  },
];

const DATA: ProcessLandingData = {
  eyebrow: "Silicone Mold · Vacuum Casting",
  h1: "Silicone Mold: Why a Prototype Mold Enters the Picture Past 30 Units",
  heroImage: "/process-silicone.jpg",
  heroSub:
    "A silicone mold yields about 5 parts on average. Because that shifts with shape and material, the quote turns on mold count more than on unit count.",
  answer:
    "3–20 units fits a silicone mold. Past 20 units with reorders expected, compare total cost against an aluminum prototype mold.",
  answerPoints: [
    "About 5 parts per mold on average. Simple shapes last longer; undercut or thin-wall parts tear sooner.",
    "Molds needed = volume ÷ 5, rounded up. 30 units is six molds.",
    "Parts are molded in production-grade injection resins (ABS, PC, PP, TPU); shrinkage is budgeted at 0.2–0.5%.",
    "5–10 days including the master. Total = master + molds + molding + post-processing.",
  ],
  disclaimer:
    "Detailed quotes and conditions vary by product depending on material, size, quantity, geometry and post-processing.",
  blocks: [
    {
      kind: "table",
      eyebrow: "Quantity",
      title: "Which Process Fits Which Volume?",
      intro:
        "A silicone mold is a cheap tool for pulling low volumes fast. 3D printing is decided by volume; injection molding by total cost.",
      columns: ["Volume", "Best-Fit Process", "Upfront Load", "Unit Cost Trend", "Lead Time", "Quality"],
      rows: [
        ["1–3 units", "3D printing · CNC", "None (modelling/printing)", "High, flat regardless of volume", "2–10 days", "Form check"],
        ["3–20 units", "Vacuum casting (silicone mold)", "Master + several molds", "Drops sharply within mold life", "5–10 days", "Same injection resin as production"],
        ["20–300 units", "Aluminum prototype mold (QDM)", "One prototype mold", "Falls toward injection unit cost", "3–5 weeks", "Injection resin"],
        ["300–1,000 units", "Prototype mold + multi-cavity", "Moderate", "Low", "4–6 weeks", "Injection resin"],
        ["1,000+ units", "Steel production mold", "High mold cost", "Lowest", "6–14 weeks", "Production-grade"],
      ],
      note:
        "A mold yields about 5 parts on average — sometimes more on a simple shape, sometimes as few as three when undercuts, thin sections or sharp corners are involved. Once you pass 20 units and the same part is likely to repeat, get an aluminum prototype mold quote (3–5 weeks) and compare the total. Where the totals cross over depends on the part, so it can't be stated in advance.",
    },
    {
      kind: "table",
      eyebrow: "Mold Life",
      title: "How Many Parts Come Out of One Mold?",
      intro:
        "The number most often missed in a quote isn't unit cost — it's mold life. Costing 30 units against a single mold leaves the quote at half the real cost.",
      columns: ["Mold Type", "Parts per Mold", "What Shortens Life", "Notes"],
      rows: [
        ["Standard RTV silicone", "About 5 on average", "Thin protrusions, sharp corners", "Simple shapes last longer than this"],
        ["Complex shapes / undercuts", "1–3", "Deep grooves, cut parting lines", "Once torn, that mold is done"],
        ["Thick walls / high-exotherm resin", "Below average", "Cure exotherm, poor release", "Corrected with cooling and release setup"],
        ["Molds stored badly", "Below average", "Direct sunlight, stored under pressure", "Store flat in dedicated trays"],
      ],
      note:
        "Dividing volume by 5 and rounding up is only the starting point for the calculation. Actual life runs lower or higher with shape, resin and part size, so we re-count the molds from the drawing. Shape is usually what shortens life — deep grooves, thin protrusions and sharp corners tear first, and high-exotherm or metal-filled resins wear a mold faster.",
    },
    {
      kind: "image",
      eyebrow: "Chart",
      title: "Past a Certain Volume, How Many Molds Do You Need?",
      intro:
        "Volume divided by parts per mold gives the mold count. At a baseline of 5, 30 units means six molds and 50 units means ten. A complex shape needs more.",
      items: [
        {
          src: "/process-guide-silicone-molds.png",
          alt: "Bar chart of silicone molds needed by volume (volume divided by about 5 parts per mold)",
          caption:
            "5 units → 1 mold, 10 → 2, 20 → 4, 30 → 6, 50 → 10. Calculated on a baseline of about 5 parts per mold.",
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Cost",
      title: "How Does the Quote Build Up?",
      intro:
        "Total = master + (silicone mold × mold count) + (molding × volume) + post-processing. Part size and geometry split the total before volume does.",
      columns: ["Item", "How It Applies", "What Drives It Up"],
      rows: [
        ["Master (SLA + finishing)", "Once", "Part size, appearance grade, curvature"],
        ["Silicone mold", "Volume ÷ 5, rounded up", "Part size, parting count (2 → 3 pieces adds 20–40%)"],
        ["Molding (injection resin, color)", "Proportional to volume", "Resin grade, number of colors"],
        ["Post-processing (deburring, painting)", "Proportional to volume", "Paint coverage, printing, assembly"],
      ],
      note:
        "A palm-sized housing, painted, at 30 units carries one master, six molds, 30 molding cycles and 30 post-processing cycles. Part size, geometry and paint coverage then multiply into the total — the same 30 units of a palm-sized housing and a case twice that size differ widely. Quoting without master finishing looks cheaper at first, but print layer lines copy straight onto the part and only show up after painting. If appearance grade is on the line, that item doesn't come out.",
    },
    {
      kind: "image",
      eyebrow: "Compare",
      title: "Same Drawing — Which Process Should You Use?",
      intro:
        "Choosing by volume alone gets it wrong about half the time. Material and surface requirements have to sit alongside it. Below is where 3D printing, vacuum casting and an aluminum prototype mold split.",
      items: [
        {
          src: "/process-guide-silicone-quantity.png",
          alt: "Comparison table of 3D printing, vacuum casting (silicone mold) and aluminum prototype mold by typical volume, material, surface and upfront load",
          caption:
            "Typical fit: 3D printing 1–10 units, vacuum casting 3–20, aluminum prototype mold 100+. Vacuum casting is chosen for material and surface, not for price.",
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Resin",
      title: "Which Injection Resin Should You Choose?",
      intro:
        "The mold is filled with a production-grade injection resin — ABS, PC, PP, TPU and the like. Deciding the production resin first lets you judge appearance and feel against the production standard.",
      columns: ["Resin", "Where Production Uses It", "What It Verifies Here", "Watch Out For"],
      rows: [
        ["ABS", "Housings, cases", "Paintable surface, fastening stiffness", "Thin walls crack under impact"],
        ["PC", "Clear/translucent covers, lenses", "Clarity, bubbles", "Drying and shrinkage control, polishing"],
        ["PC/ABS", "Standard appearance parts", "Paint and gloss uniformity", "Color matching takes time"],
        ["PP", "Hinges, lids, chemical contact", "Flexibility, repeated bending", "Shrinkage can exceed 1%"],
        ["TPU", "Grips, bumpers, seals", "Rubber feel, elasticity", "Release defects, thin walls tear"],
        ["PMMA / epoxy", "Lenses, potting, structural prototypes", "Clarity, dimensional stability", "Brittle, extra finishing"],
      ],
      note:
        "Vacuum casting fills at low pressure and low speed, so molding conditions differ from injection molding. If drop or heat tests must pass to a production standard, or certification is involved, we verify with a prototype or production mold. Clear parts add effort for bubble control and polishing, and thick sections can warp or crack from cure exotherm — we switch to a low-exotherm grade or pour in stages.",
    },
    {
      kind: "table",
      eyebrow: "Design Rules",
      title: "What Design Standards Should Guide the Master?",
      intro:
        "Lock these in before cutting the master — its surface gets copied directly onto the part, so anything missed here shows up later as an appearance complaint.",
      columns: ["Item", "Standard", "Reason"],
      rows: [
        ["Shrinkage", "0.2–0.5%", "Resin cure shrinkage; compensate fitted areas on the master"],
        ["Minimum wall thickness", "1.0–1.5mm", "Filling/bubbles"],
        ["Maximum wall thickness", "within 10mm (general)", "Exotherm/bubbles/uneven cure"],
        ["Draft", "1–2°", "Demolding"],
        ["Undercuts", "Possible (silicone flexibility)", "Shortens life/tearing; deep ones need a split mold"],
        ["Corner radius", "R0.5 or more", "Tearing/stress concentration"],
        ["Thin protrusions", "0.8mm or more", "Mold tearing"],
        ["Text/logos", "0.3mm+ raised or engraved", "Reproduction limit"],
        ["Clear sections", "Needs polishing", "Bubbles/surface defects"],
      ],
      note:
        "Build the master to final dimensions plus 0.2–0.5% shrinkage. Fit tolerances of ±0.1mm or tighter aren't guaranteed with vacuum casting — we flag this up front when reviewing a drawing and point toward a different process.",
    },
    {
      kind: "steps",
      eyebrow: "Lead Time",
      title: "What's the Day-by-Day Path to 5–10 Days?",
      intro: "Master through post-processing takes 5–10 days. Here's how it breaks down.",
      items: [
        {
          title: "Master model (1–3 days)",
          body: "Made via SLA or CNC — SLA for precision, CNC for strength. Part size, curvature and parting design decide the effort here.",
        },
        {
          title: "Master finishing (0.5–1 day)",
          body: "Sanding and primer remove print layer lines. Skip this and the quote looks cheaper at first, but the lines show up after painting and come back as rework. Appearance-grade parts don't skip it.",
        },
        {
          title: "Silicone mold making (1–2 days)",
          body: "We set the parting line, pour RTV silicone, and cure at room temperature for 8–24 hours. Each extra parting line adds silicone, assembly labor, and the risk of trapped debris.",
        },
        {
          title: "Casting (0.5–1 day per batch)",
          body: "Injection resin is vacuum-degassed, poured, cured and demolded. Each batch holds 5–20 units; a color change adds cleaning and pigment swap time.",
        },
        {
          title: "Post-processing & painting (0.5–2 days)",
          body: "Deburring, sanding, painting, printing, and insert assembly. Painted parts use minimal release agent — release-agent residue is the single biggest cause of paint defects.",
        },
      ],
      note:
        "Master through post-processing takes 5–10 days. Past 20 units, with the same part running repeatedly, or with tolerances under ±0.1mm, this process isn't the answer — we'll point you to a prototype or production mold instead.",
    },
    {
      kind: "image",
      eyebrow: "In the shop",
      title: "How We Make the Master and the Mold",
      intro:
        "We remove print-layer lines from the master output, then pour silicone over it to form the mold. How much care goes into the earlier steps shows up directly in the final part's surface.",
      items: [
        {
          src: "/process-3dprint.jpg",
          alt: "3D printer producing a vacuum-casting master model",
          caption: "The master is made via SLA or CNC — SLA for precision, CNC for strength.",
        },
        {
          src: "/process-vacuum-cast2.jpg",
          alt: "Worker handling a wood pattern and mold on a vacuum-casting shop floor",
          caption: "We set the parting line and pour silicone, curing at room temperature for 8–24 hours. More parting lines means more places it can tear.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Not a fit",
      title: "What Requests Don't Fit a Silicone Mold?",
      intro:
        "The word \"silicone\" alone causes a lot of quoting mix-ups — whether it means the mold or the part material changes the process entirely.",
      items: [
        {
          title: "Request for a silicone part → LSR",
          body: "If the part material itself is silicone, that's LSR or compression molding. An RTV mold can't produce a silicone part — only an injection-resin one.",
        },
        {
          title: "Over 20 units + reorders → prototype mold",
          body: "Re-casting the mold repeatedly keeps unit cost from falling below molding plus post-processing. With reorders expected, an aluminum prototype mold (3–5 weeks) wins on total cost.",
        },
        {
          title: "Tolerance under ±0.1mm + assembly → injection molding",
          body: "Shrinkage variance makes assembly-fit dimensions unreliable. Either tighten only the functional dimensions, or move up to a prototype/production mold.",
        },
        {
          title: "Medical/food certification → LSR or medical-grade injection molding",
          body: "ISO 10993, FDA 21 CFR 177.2600, or USP Class VI requirements mean not just the material but the release agent and cleaning agents need to meet grade. Vacuum casting is strong for general industrial prototypes.",
        },
        {
          title: "Transparent + thick walls",
          body: "Bubbles and warping hit at the same time. We quote with a 70–80% yield assumption.",
        },
        {
          title: "Requiring production-equivalent material properties",
          body: "Even with injection resin, the low-pressure fill means molding conditions differ from production. If drop or heat tests must pass production standards, we verify with a prototype or production mold instead.",
        },
      ],
      note:
        "HANDYHAND handles everything from the master through vacuum casting, painting, and assembly in one continuous flow. We oversee post-processing quality directly at our partner factory in Guangdong, China, and our MIDLAND (US two-way radio) parts have over 5 million units in cumulative production.",
    },
    {
      kind: "image",
      eyebrow: "Watch out",
      title: "This Is LSR Injection Molding, Not Vacuum Casting",
      intro:
        "The product below is made of silicone material. That's a different line from vacuum casting, which uses silicone as the mold — we sort this out first whenever an inquiry comes in.",
      items: [
        {
          src: "/process-silicone2.jpg",
          alt: "Silicone phone cases in various colors — silicone-material parts fall under LSR injection molding",
          caption: "If the part material is silicone, that's liquid silicone injection (LSR) or compression molding. An RTV mold only produces injection-resin parts.",
        },
      ],
    },
  ],
  faqTitle: "Frequently Asked Questions Before Ordering a Silicone Mold / Vacuum Casting",
  faq: FAQ,
  related: [
    {
      href: "/en/ai-analysis",
      label: "Free AI Manufacturing Analysis",
      desc: "Upload a drawing (STP, STEP, DXF, DWG) and we'll analyze shape, dimensions, material, and manufacturing method, then route it into a quote request.",
    },
    {
      href: "/en/process/injection-molding",
      label: "Injection Molding Guide",
      desc: "How to choose a mold, and set shrinkage and tolerance, once you move past 20 units into mass production.",
    },
    {
      href: "/en/process/cnc-machining",
      label: "CNC Machining Guide",
      desc: "Axis selection and tolerance standards for when the master is CNC-machined, or for low-volume metal parts.",
    },
    {
      href: "/en/portfolio",
      label: "Portfolio",
      desc: "MIDLAND's 5 million+ cumulative units, Shinjimoru, Found/Founded — projects that moved from low-volume validation into mass production.",
    },
  ],
  ctaTitle: "Find Out If Your Product Needs Vacuum Casting or Injection Molding",
  ctaBody:
    "Upload your drawing and we'll analyze the manufacturing method and process for free — including how many molds you'd need and how to build the master. Upload directly at https://handyhand.co.kr/en/ai-analysis.",
};

export const metadata: Metadata = pageMetadata({
  title: "Silicone Mold: Why a Prototype Mold Enters the Picture Past 30 Units | HANDYHAND",
  description:
    "Silicone molds (vacuum casting) fit the 3–20 unit range. How to count molds on a baseline of about 5 parts per mold, the master/mold/molding/post-processing cost structure, choosing ABS, PC, PP or TPU injection resins, 0.2–0.5% shrinkage and design rules, where it's confused with LSR, and a 5–10 day lead time.",
  path: PATH,
  alternatePath: "/process/silicone-mold",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    serviceJsonLd({
      name: "Silicone Mold (RTV) Making & Vacuum Casting Low-Volume Production",
      serviceType: "Silicone mold (RTV) making and vacuum casting for low-volume production",
      description:
        "Low-volume production of 3–20 units covering master-model making (SLA/CNC), silicone mold making, injection-resin vacuum casting, and post-processing/painting. Mold count is sized from required volume and mold life for quoting. Detailed quotes and conditions vary by product depending on material, size, quantity, geometry and post-processing.",
      path: PATH,
    }),
    faqPageJsonLd(FAQ, PATH),
    breadcrumbJsonLd([
      { name: "Home", path: "/en" },
      { name: "Process", path: "/en/process" },
      { name: "Silicone Mold", path: PATH },
    ]),
  ],
};

export default function SiliconeMoldPageEn() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ProcessLandingEn data={DATA} />
    </>
  );
}
