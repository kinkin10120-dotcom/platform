import type { Metadata } from "next";
import ProcessLandingEn, { type ProcessLandingData } from "@/components/ProcessLandingEn";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const PATH = "/en/process/injection-molding";

/**
 * English version of src/app/process/injection-molding/page.tsx. Figures and thresholds are
 * carried over unchanged from the Korean source (documents/기술지식/01_사출금형_설계.md,
 * 05_수주판단_체크리스트.md) — only the language changes.
 */

const FAQ = [
  {
    q: "We only need about 500 units a year — do we really need a steel mold?",
    a: "No. Steel molds only make economic sense above roughly 1,000 units/year. Below that, we recommend validating form and fit first with an aluminum prototype mold (2–4 weeks) or a silicone mold, then moving to a steel mold once mass production is confirmed — a common two-stage approach.",
  },
  {
    q: "How much does a mold usually cost?",
    a: "The part's largest dimension is the first thing that moves mold cost. For a single cavity in general-grade steel with no undercuts, treating 100mm and under as the baseline, 100–300mm runs roughly twice that and over 300mm goes further still. Undercuts, cavity count, steel grade and surface finish add on top, so the actual figure is set once we have the drawing and the volume.",
  },
  {
    q: "Can mold-making and mass production both finish within 4 weeks?",
    a: "Realistically, not for a new mold. Even a small mold needs 4–6 weeks to build, plus 1–3 weeks for trial shots and revisions — 6–9 weeks is the baseline. Rush turnaround adds a 30–50% surcharge, and pulling the schedule in starts with finalizing the drawing and the surface-finish grade first.",
  },
  {
    q: "How is shrinkage handled? I'm worried dimensions won't match.",
    a: "Mold dimensions are set as part dimensions × (1 + shrinkage rate), using a material-specific range (e.g. ABS 0.3–0.8%, PP 1.0–2.5%). For PP, PE, and POM — where shrinkage runs 1.5% or higher — we schedule 1–2 dimensional correction rounds after the first trial shot. PA parts keep changing dimensionally from moisture absorption right after molding, so we measure them 24–48 hours later.",
  },
  {
    q: "Who owns the mold, and where is it stored?",
    a: "Ownership typically transfers to the customer once payment is settled in full. Storage location, duration, storage fees, and handover terms should be written into the contract, and the quote should spell out cavity count, steel grade, guaranteed shot count, number of trial shots, and revision scope.",
  },
];

const DATA: ProcessLandingData = {
  eyebrow: "Injection Molding",
  h1: "Injection Molding: Where's the Line Between Low-Volume and Mass Production?",
  heroImage: "/process-injection.jpg",
  heroSub:
    "Volume, shape, and material decide which mold approach — and what it costs. Here are the practical numbers to check before you order.",
  answer:
    "At 1,000+ units a year, go with a steel mold; below that, an aluminum prototype mold or silicone mold is more economical.",
  answerPoints: [
    "Steel mold break-even: roughly 1,000 units/year",
    "Under 1,000 units: aluminum prototype mold, 2–4 weeks to build",
    "Mold cost baseline: 100mm and under = 1×, 100–300mm ≈ 2×, over 300mm further still",
    "Lead time: mold 4–14 weeks + trial shots/revisions 1–3 weeks",
  ],
  disclaimer:
    "Detailed quotes and conditions vary by product depending on material, size, quantity, geometry and post-processing.",
  blocks: [
    {
      kind: "table",
      eyebrow: "Quantity",
      title: "Which Mold Fits Which Volume Range?",
      intro:
        "Annual volume decides the method, because mold cost divided by volume — the per-unit mold amortization — is what drives unit price.",
      columns: ["Annual Volume", "Recommended Method", "Mold Cost Level", "Lead Time", "Key Consideration"],
      rows: [
        ["1–100 units", "3D printing / vacuum casting (silicone mold)", "Low", "1–3 weeks", "Form/fit validation, display or investor samples"],
        ["100–1,000 units", "Aluminum prototype mold (QDM)", "Low–medium", "2–4 weeks", "Good for testing resin and color changes"],
        ["1,000–10,000 units", "Steel mold, 1 cavity (P20-class)", "Medium (100mm baseline)", "4–6 weeks", "Mold amortization starts showing up in unit price"],
        ["10,000–100,000 units", "Steel mold, 2–4 cavities", "1.5–3× baseline", "6–10 weeks", "Doubling cavities roughly 1.5–1.8× the mold cost"],
        ["100,000+ units", "High-durability steel (SKD61 or better)", "Baseline +5–10%", "8–14 weeks", "Target life = target volume × 1.5 safety factor"],
      ],
      note:
        "Mold cost levels above are relative, set against a 1-cavity, general-steel, no-undercut baseline. Larger parts push mold cost up even at the same volume; a firm quote should be based on 3D data compared across 2–3 shops.",
    },
    {
      kind: "cards",
      eyebrow: "Cost Drivers",
      title: "What Pushes Mold Cost Up?",
      intro:
        "Mold cost rises in this order: part size → undercuts → cavity count → steel grade → surface finish grade. Trimming in that order is the most effective way to cut cost.",
      items: [
        {
          title: "Part's largest dimension",
          body: "Under 100mm is the baseline; 100–300mm runs roughly twice that and over 300mm goes further. The mold base — steel plus machined area — is over half the total cost, so size translates almost directly into mold price.",
        },
        {
          title: "Number of undercuts",
          body: "Each side hole or hook needs a slide core (the largest adder), then a lifter, then an angled pin. Four or more undercuts can push mold cost up 1.5× or more.",
        },
        {
          title: "Cavity count",
          body: "2 cavities: 1.5–1.8×. 4 cavities: 2.5–3×. 8 cavities: 4×+. Per-unit molding cost drops, but upfront investment and press tonnage rise together.",
        },
        {
          title: "Steel grade",
          body: "S45C 1.0 / P20-class 1.2–1.5 / NAK80 1.5–2.0 / SKD61 2.0–2.5 / STAVAX 2.5–3.5. The upgrade typically adds 5–10% to total cost but roughly doubles or triples mold life.",
        },
        {
          title: "Structure & surface",
          body: "3-plate mold +30–60%. Hot runner and conformal cooling each add close to half the base mold cost, while texture/high-gloss (SPI) upgrades add less. With all three stacked, mold cost can nearly double.",
        },
        {
          title: "Design changes that lower cost",
          body: "Converting an undercut to a snap-fit assembly feature drops the slide core and moves mold cost down a tier, and shaves tens of won per shot off unit cost. Dropping wall thickness from 4mm to 2mm can cut cycle time by 30–40%.",
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Shrinkage",
      title: "What Shrinkage Rate Should We Use by Material?",
      intro:
        "Mold dimensions = part dimensions × (1 + shrinkage rate). Use a range, not a single value, and leave correction margin on critical dimensions.",
      columns: ["Resin", "Typical Shrinkage", "Practical Range", "Watch Out For"],
      rows: [
        ["ABS", "0.5%", "0.3–0.8%", "Low post-shrinkage, general-purpose"],
        ["PC/ABS", "0.5%", "0.4–0.7%", "Standard for appearance parts"],
        ["PC", "0.6%", "0.5–0.7%", "Very moisture-sensitive — dry to under 0.02% moisture"],
        ["PP", "1.5%", "1.0–2.5%", "Semi-crystalline, high anisotropy"],
        ["PE", "2.0%", "1.5–3.0%", "Increases with thickness; forced ejection possible"],
        ["PA66", "1.5%", "1.0–2.0%", "Add 0.3–0.8% separately for moisture swelling"],
        ["PA66+GF30", "0.3% (flow) / 0.7% (cross)", "0.2–0.8%", "Anisotropic, warps easily, high mold wear"],
        ["POM", "2.0%", "1.8–2.5%", "Dimensional stability needs annealing"],
        ["PMMA", "0.5%", "0.3–0.8%", "Gate-area stress can cause birefringence/cracking"],
        ["PBT", "0.5%", "0.4–0.8%", "Electronics parts; 0.2–0.5% with GF added"],
        ["TPE/TPU", "1.0%", "0.5–2.0%", "Rises as hardness drops"],
      ],
      note:
        "For PP, PE, and POM — where shrinkage is 1.5% or higher — schedule 1–2 correction rounds after the first trial shot. PA parts aren't dimensionally stable right after molding, so precision-fit parts should be measured 24–48 hours later.",
    },
    {
      kind: "table",
      eyebrow: "Design Rules",
      title: "What Should We Check First on the Drawing?",
      intro: "Most mold rework comes down to three things: texture draft, uniform wall thickness, and rib thickness.",
      columns: ["Item", "Recommended Standard", "What Happens If You Don't"],
      rows: [
        ["Base wall thickness", "1.5–3.0mm (small parts 1.0–2.0mm)", "Sink marks, warping, longer cooling time"],
        ["Wall thickness variation", "Within ±25% of adjacent sections, no sharp transitions", "Sink marks, weld lines"],
        ["Ribs", "Thickness 0.4–0.6t, height within 3t", "Sink marks, short shots"],
        ["Bosses", "Outer diameter = 2.5–3× inner diameter, wall ≤0.6t", "Sink marks, cracking"],
        ["Draft angle", "General 0.5° (recommended 1–2°), high-gloss 1.5–3°", "Scuffing on ejection, blushing"],
        ["Texture draft", "+1° per 0.025mm of texture depth", "Mold rework after trial shot — the most common rework cause"],
        ["Minimum hole", "Ø1.0, depth within 3× diameter", "Pin breakage, bending, higher maintenance cost"],
        ["Assembly tolerance", "±0.05 or looser — standard mold", "Tighter than ±0.02 across the board needs precision tooling and separate inspection terms"],
      ],
      note: "Nailing down draft, wall thickness, and ribs at the drawing stage cuts mold revision rounds and pulls the schedule in.",
    },
    {
      kind: "table",
      eyebrow: "Mold Life",
      title: "How Long Does a Mold Last?",
      intro: "Set the life requirement as target volume × 1.5 safety factor. When volume is high, upgrading steel grade is almost always worth it.",
      columns: ["Steel Grade", "Hardness", "Expected Life (shots)", "Cost Index", "Best For"],
      rows: [
        ["S45C", "180–220 HB", "10K–50K", "1.0", "Prototype molds, simple shapes"],
        ["P20-class (1.2311/1.2738)", "28–32 HRC", "100K–300K", "1.2–1.5", "General mass production"],
        ["NAK80", "38–42 HRC", "300K–500K", "1.5–2.0", "High-gloss finishes, polishes well"],
        ["SKD61 (H13)", "48–52 HRC", "500K–1M", "2.0–2.5", "High durability, GF-filled resin, large parts"],
        ["STAVAX (S136)", "50–54 HRC", "1M+", "2.5–3.5", "Transparent, optical, medical parts"],
      ],
      note:
        "Glass-fiber-filled (GF30) resin wears molds 3–5× faster — we recommend SKD61 or better even at lower volumes. Specify guaranteed shot count and after-sales terms in the quote.",
    },
    {
      kind: "steps",
      eyebrow: "Lead Time",
      title: "What's the Mold-Making Sequence and Timeline?",
      items: [
        {
          title: "DFM & Design Approval (3–7 days)",
          body: "We finalize parting line, gate, ejection, and cooling from 3D data, and build in the undercut strategy and shrinkage rate.",
        },
        {
          title: "Mold Machining (3–10 weeks)",
          body: "Small molds 4–6 weeks, mid-size 6–10 weeks, large 10–14 weeks — CNC, EDM, wire-cut, polishing, and assembly in sequence.",
        },
        {
          title: "First Trial Shot — T1 (2–5 days)",
          body: "We inspect dimensions and appearance and log issues. Texture and draft problems surface at this stage.",
        },
        {
          title: "Revision & T2 (1–2 weeks)",
          body: "We make dimensional corrections and appearance fixes. High-shrinkage resins typically need 1–2 correction rounds.",
        },
        {
          title: "Production Sign-off (3–5 days)",
          body: "We lock in approved samples and inspection criteria (dimensions, appearance) and fix mass-production conditions.",
        },
        {
          title: "Mass Production",
          body: "Lead time is calculated from cavity count and cycle time. Production status is shared in real time through HANDYWORKS.",
        },
      ],
      note:
        "Total 4–14 weeks; rush adds a 30–50% surcharge. A new mold inside 4 weeks is close to impossible. HANDYHAND builds molds at our partner factory in Guangdong, China and verifies T1/T2 trials on site ourselves.",
    },
    {
      kind: "cards",
      eyebrow: "Prepare",
      title: "What Should We Have Ready Before Ordering?",
      items: [
        {
          title: "3D data (STEP)",
          body: "2D drawings alone leave a 20–30% quoting margin of error. With STEP data, we can size mold cost, press tonnage, and cycle time accurately.",
        },
        {
          title: "Volume (annual and total)",
          body: "Tell us annual volume and total volume separately — cavity count, steel grade, and mold amortization all come from these numbers.",
        },
        {
          title: "Material grade",
          body: "Specifying the exact resin grade locks in shrinkage rate, drying conditions, and steel grade. If undecided, we'll propose two options suited to the application.",
        },
        {
          title: "Appearance grade",
          body: "Let us know the SPI grade or whether texture is needed — this changes polishing effort and steel grade requirements.",
        },
        {
          title: "Post-processing scope",
          body: "Specify whether painting, plating, printing, assembly, and inspection (FAI) are included so total cost can be compared apples-to-apples.",
        },
        {
          title: "Mold ownership & storage terms",
          body: "Agreeing on ownership transfer point, storage location/duration, and handover terms up front keeps mass production running without disputes.",
        },
      ],
    },
  ],
  faqTitle: "Frequently Asked Questions Before Ordering an Injection Mold",
  faq: FAQ,
  related: [
    {
      href: "/en/ai-analysis",
      label: "Free AI Manufacturing Analysis",
      desc: "Upload a drawing (STP, STEP, DXF, DWG) and our AI analyzes shape, dimensions, material, and manufacturing method, then routes it into a quote request.",
    },
    {
      href: "/en/process/die-casting",
      label: "Die Casting Guide",
      desc: "For metal parts, check the aluminum/zinc/magnesium alloy selection criteria and tonnage calculation.",
    },
    {
      href: "/en/portfolio",
      label: "Portfolio",
      desc: "See real tooling and mass-production projects, including Shinjimoru and MIDLAND.",
    },
    {
      href: "/en/process",
      label: "Full Process Overview",
      desc: "See where mold-making and mass production fit in our 9-step process, from planning to shipping.",
    },
  ],
  ctaTitle: "Find Out Which Mold Approach Fits Your Drawing",
  ctaBody: "Upload your drawing and we'll analyze the manufacturing method and process for free. Consultation and quotes are also free.",
};

export const metadata: Metadata = pageMetadata({
  title: "Injection Molding: Where's the Line Between Low-Volume and Mass Production? | HANDYHAND",
  description:
    "The line between steel and aluminum prototype molds sits around 1,000 units/year. Mold cost by volume, undercut/cavity surcharges, shrinkage by material, tolerance and draft design rules, mold life, and lead time — the practical standards for ordering an injection mold.",
  path: PATH,
  alternatePath: "/process/injection-molding",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    serviceJsonLd({
      name: "Injection Mold Design, Tooling & Injection Molding Production",
      serviceType: "Injection mold design, tooling and plastic injection molding",
      description:
        "Injection mold design and tooling (steel or aluminum prototype molds) sized to part geometry and volume, T1/T2 trial-shot verification, and injection-molded mass production. Molds are built at our partner factory in Guangdong, China, with quality control performed directly by our own team.",
      path: PATH,
    }),
    faqPageJsonLd(FAQ, PATH),
    breadcrumbJsonLd([
      { name: "Home", path: "/en" },
      { name: "Process", path: "/en/process" },
      { name: "Injection Molding", path: PATH },
    ]),
  ],
};

export default function InjectionMoldingPageEn() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ProcessLandingEn data={DATA} />
    </>
  );
}
