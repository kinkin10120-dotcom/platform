import type { Metadata } from "next";
import ProcessLandingEn, { type ProcessLandingData } from "@/components/ProcessLandingEn";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const PATH = "/en/process/silicone-mold";

/**
 * English version of src/app/process/silicone-mold/page.tsx. Figures and thresholds are
 * carried over unchanged from the Korean source (documents/기술지식/03_실리콘금형_설계.md,
 * 05_수주판단_체크리스트.md) — only the language changes. Currency stays in KRW (₩) to avoid
 * introducing an estimated FX conversion.
 */

const FAQ = [
  {
    q: "Can one silicone mold produce 100 units?",
    a: "Yes, but you'll need several molds. A standard RTV mold lasts 25–50 pulls for simple shapes, or 15–25 with undercuts — so 100 units needs 2–4 molds, and mold cost scales 2–4× with it. If you're past 100 units and expect reorders, an aluminum prototype mold (3–5 weeks) comes out cheaper on total cost.",
  },
  {
    q: "Can we make 30 units of a silicone product in low volume?",
    a: "Not through vacuum casting, if the part material itself is silicone. Vacuum casting uses silicone as the mold and pours polyurethane into it — the output is polyurethane, not silicone. An actual silicone part needs liquid silicone injection (LSR) or compression molding; for low volumes, check mold cost and volume requirements first.",
  },
  {
    q: "What's the unit cost for a run of 30?",
    a: "For a palm-sized housing, painted, 30 units runs about ₩2.8M total, or roughly ₩93,000 per unit — ₩300,000 for the master, ₩700,000 for 2 molds, ₩1.2M for molding (₩40,000 × 30), and ₩600,000 for post-processing (₩20,000 × 30). The same part via 3D printing for 30 units runs ₩2M–2.8M, so at similar pricing we'd recommend vacuum casting for its better appearance and texture.",
  },
  {
    q: "Is a ±0.1mm tolerance guaranteed?",
    a: "Not on assembly-critical dimensions. Polyurethane shrinks 0.2–0.5% as it cures, and that range isn't perfectly consistent. We compensate by building shrinkage into the master and keep precision only on functional dimensions. If you need ±0.1mm across the board plus assembly fit, a prototype or production mold is the safer route.",
  },
  {
    q: "Can a mold be reused indefinitely?",
    a: "A silicone mold is a consumable, not a tool steel mold. Once it reaches end of life, you re-cast from the master. How long it lasts depends on storage — direct sunlight, heat, or being stored under pressure will warp it and throw off the next part's dimensions. We store molds flat in dedicated trays, and at the quoting stage we agree on whether molds go to the customer, are discarded, or are reused.",
  },
];

const DATA: ProcessLandingData = {
  eyebrow: "Silicone Mold · Vacuum Casting",
  h1: "Silicone Mold (Vacuum Casting): How Many Units Is the Practical Limit?",
  heroImage: "/process-silicone.jpg",
  heroSub:
    "Silicone molds are a tool for the 10–100 unit range. Unit cost hinges on how many molds you actually need and how much master rework goes in.",
  answer:
    "10–100 units fits silicone molds. Past roughly 200 units with reorders expected, a prototype mold is cheaper on total cost.",
  answerPoints: [
    "Sweet spot is 10–100 units, with 10–50 being most comfortable. 5–10 days including the master.",
    "Mold life drops fast: 25–50 pulls for simple shapes, 15–25 with undercuts.",
    "Upfront cost: master ₩100K–500K, silicone mold ₩200K–800K. Double that if you need two molds.",
    "Molding cost runs ₩30K–150K per unit; shrinkage is budgeted at 0.2–0.5%.",
  ],
  blocks: [
    {
      kind: "table",
      eyebrow: "Quantity",
      title: "Which Process Fits Which Volume?",
      intro: "A silicone mold is a cheap tool for pulling low volumes fast. 3D printing is decided by volume; injection molding by total cost.",
      columns: ["Volume", "Best-Fit Process", "Upfront Cost", "Unit Cost Trend", "Lead Time", "Quality"],
      rows: [
        ["1–5 units", "3D printing · CNC", "None", "High, flat regardless of volume", "2–10 days", "Form check"],
        ["10–50 units", "Vacuum casting (silicone mold)", "Master + mold cost", "Drops sharply within mold life", "5–10 days", "Near-production appearance"],
        ["50–300 units", "Aluminum prototype mold (QDM)", "Prototype mold cost", "Falls to injection-level unit cost", "3–5 weeks", "Actual resin"],
        ["300–1,000 units", "Prototype mold + multi-cavity", "Moderate", "Low", "4–6 weeks", "Actual resin"],
        ["1,000+ units", "Steel production mold", "High mold cost", "Lowest", "6–14 weeks", "Production-grade"],
      ],
      note:
        "Find the crossover by dividing the upfront-cost gap by the unit-cost gap. If 3D printing runs ₩50K/unit and vacuum casting is a ₩700K mold at ₩20K/unit, the crossover is ₩700K ÷ ₩30K ≈ 24 units. Mold life then adds another wrinkle — at a life of 25 pulls, requesting 50 units means two molds and an upfront cost of ₩1.4M, which needs to be recalculated. Quoting 50 units on the 24-unit assumption is a straight loss.",
    },
    {
      kind: "image",
      eyebrow: "Chart",
      title: "Where Does the Unit-Cost Line Cross Over?",
      intro:
        "Assuming a ₩700K mold, ₩20K/unit molding cost, and a 25-pull mold life, here's unit cost by volume. The line crosses around 24 units, and doesn't drop below ₩48K even past 50 units.",
      items: [
        {
          src: "/process-guide-silicone-quantity.png",
          alt: "Bar chart comparing per-unit cost of vacuum casting (silicone mold) vs. 3D printing by volume",
          caption: "₩90K at 10 units, ₩67K at 30 units, ₩48K from 50 units on. The dashed line is 3D printing's ₩50K/unit.",
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Mold Life",
      title: "How Many Pulls Does a Mold Survive?",
      intro:
        "The number most often missed in a quote isn't unit cost — it's mold life. Quoting 50 units against a single mold leaves the quote half-costed.",
      columns: ["Mold Type", "Typical Life (units)", "Best-Case (units)", "Notes"],
      rows: [
        ["Standard RTV silicone", "20–30", "50–100", "Typical vacuum-casting average"],
        ["Premium silicone (high tear strength)", "30–50", "100–150", "More resistant to tearing"],
        ["HTV silicone", "100–300", "300–500", "Higher hardness/heat resistance, harder to make"],
        ["Complex shapes / undercuts", "15–25", "30", "Tears first at sharp corners"],
        ["Simple shapes", "30–50", "100", "2-piece parting line"],
      ],
      note:
        "Divide required volume by mold life and round up. At a life of 25 and a need for 50 units, that's 2 molds — and double the mold cost. Shape is usually what cuts life short: deep grooves, thin protrusions, and sharp corners tear first. High-exotherm polyurethane or metal-filled resin also wears molds out faster.",
    },
    {
      kind: "image",
      eyebrow: "Chart",
      title: "How Many Molds Does 100 Units Need?",
      intro:
        "Volume divided by mold life gives the mold count. A request for 100 units needs four molds; 200 units needs eight — and that's where mold cost doubles, then quadruples.",
      items: [
        {
          src: "/process-guide-silicone-molds.png",
          alt: "Bar chart of silicone molds needed by volume (volume divided by 25-pull mold life)",
          caption: "30 and 50 units need 2 molds, 100 needs 4, 200 needs 8. At ₩350K per mold, 100 units means ₩1.4M in mold cost alone.",
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Cost",
      title: "What Does a Run of 30 Actually Cost?",
      intro:
        "Total cost = master + (mold cost × mold count) + (molding cost × volume) + post-processing. Here's a palm-sized housing, painted, for 30 units.",
      columns: ["Item", "Unit Cost", "Quantity", "Total"],
      rows: [
        ["Master (SLA + finishing)", "₩300,000", "1", "₩300,000"],
        ["Silicone mold", "₩350,000", "2 (at a 20-pull life)", "₩700,000"],
        ["Molding (polyurethane, color)", "₩40,000", "30", "₩1,200,000"],
        ["Post-processing (deburring, painting)", "₩20,000", "30", "₩600,000"],
        ["Total", "-", "-", "₩2,800,000"],
        ["Per unit", "-", "-", "≈ ₩93,000"],
      ],
      note:
        "The same part via 3D printing for 30 units runs ₩50,000–80,000 per unit including post-processing — ₩2M–2.8M total. At similar pricing, we'd recommend vacuum casting for its better appearance and texture. Larger parts need proportionally more silicone, which drives mold cost up sharply; moving from a 2-piece to a 3-piece parting line adds another 20–40%.",
    },
    {
      kind: "table",
      eyebrow: "Resin",
      title: "Which Polyurethane Resin Should You Choose?",
      intro: "Polyurethane is the most common resin poured into these molds. Grade depends on whether stiffness, feel, or transparency matters most.",
      columns: ["Resin", "Hardness", "Characteristics", "Typical Use"],
      rows: [
        ["ABS-like polyurethane", "Shore D 70–80", "Good stiffness/appearance, paints well", "Housings, cases"],
        ["PP-like polyurethane", "Shore D 60–70", "Flexible, shock-absorbing", "Covers, hinge areas"],
        ["Rubber-like polyurethane", "Shore A 30–90", "Elastic, anti-slip", "Grips, seals, bumpers"],
        ["Clear polyurethane", "Shore D 70–85", "Transparent, may yellow", "Lenses, windows"],
        ["Heat-resistant polyurethane", "100–130°C", "High-temperature environments", "Automotive interiors"],
        ["Epoxy", "Shore D 80–90", "Dimensionally stable/stiff, brittle", "Structural prototypes, electronics potting"],
      ],
      note:
        "Polyurethane's material properties don't match production resins. If you need ABS-, PC-, or PP-equivalent properties, vacuum casting isn't the answer — move to a prototype or production mold instead. Clear parts add 30–50% for bubble control and polishing, and thick sections can warp or crack from cure exotherm — switch to a low-exotherm grade or pour in stages.",
    },
    {
      kind: "table",
      eyebrow: "Design Rules",
      title: "What Design Standards Should Guide the Master?",
      intro:
        "Lock these in before cutting the master — its surface gets copied directly onto the part, so anything missed here shows up later as an appearance complaint.",
      columns: ["Item", "Standard", "Reason"],
      rows: [
        ["Shrinkage", "0.2–0.5%", "Polyurethane cure shrinkage; compensate fitted areas on the master"],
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
          body: "Made via SLA or CNC — SLA for precision, CNC for strength. This step runs ₩100K–500K.",
        },
        {
          title: "Master finishing (0.5–1 day)",
          body: "Sanding and primer remove print layer lines. Skip this and the quote looks cheaper at first, but the lines show up after painting and come back as rework. Budget ₩30K–150K for it.",
        },
        {
          title: "Silicone mold making (1–2 days)",
          body: "We set the parting line, pour RTV silicone, and cure at room temperature for 8–24 hours. Each extra parting line adds silicone, assembly labor, and the risk of trapped debris.",
        },
        {
          title: "Casting (0.5–1 day per batch)",
          body: "Polyurethane is vacuum-degassed, poured, cured, and demolded. Each batch holds 5–20 units; a color change adds cleaning and pigment swap time.",
        },
        {
          title: "Post-processing & painting (0.5–2 days)",
          body: "Deburring, sanding, painting, printing, and insert assembly. Painted parts use minimal release agent — release-agent residue is the single biggest cause of paint defects.",
        },
      ],
      note:
        "Master through post-processing takes 5–10 days. Past 200 units, with the same part running repeatedly, or with tolerances under ±0.1mm, this process isn't the answer — we'll point you to a prototype or production mold instead.",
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
          body: "If the part material itself is silicone, that's LSR or compression molding. An RTV mold can't produce a silicone part — only a polyurethane one.",
        },
        {
          title: "Over 200 units + reorders → prototype mold",
          body: "Re-casting the mold repeatedly keeps unit cost from falling further. With reorders expected, an aluminum prototype mold (3–5 weeks) wins on total cost.",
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
          body: "Polyurethane's properties don't match ABS, PC, or PP. If drop or heat tests must pass production standards, we verify with a prototype or production mold instead.",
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
          caption: "If the part material is silicone, that's liquid silicone injection (LSR) or compression molding. An RTV mold only produces polyurethane parts.",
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
      desc: "How to choose a mold, and set shrinkage and tolerance, once you move past 200 units into mass production.",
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
  title: "Silicone Mold (Vacuum Casting): How Many Units Is the Practical Limit? | HANDYHAND",
  description:
    "Silicone molds (vacuum casting) fit the 10–100 unit range. How to count molds needed from mold life, the master/mold/molding cost structure, polyurethane resin choice, 0.2–0.5% shrinkage and design rules, where it's confused with LSR, and a 5–10 day lead time.",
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
        "Low-volume production of 10–100 units covering master-model making (SLA/CNC), silicone mold making, polyurethane vacuum casting, and post-processing/painting. Mold count is sized from required volume and mold life for quoting.",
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
