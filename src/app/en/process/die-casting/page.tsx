import type { Metadata } from "next";
import ProcessLandingEn, { type ProcessLandingData } from "@/components/ProcessLandingEn";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const PATH = "/en/process/die-casting";

/**
 * English version of src/app/process/die-casting/page.tsx. Figures and thresholds are carried
 * over unchanged from the Korean source (documents/기술지식/02_다이캐스팅_설계.md,
 * 05_수주판단_체크리스트.md) — only the language changes. The site publishes no unit prices, so
 * currency is not used here: cost is described as structure and relative level only.
 */

const FAQ = [
  {
    q: "Should we choose aluminum or zinc?",
    a: "Zinc (Zamak 3/5, hot chamber) suits appearance parts, plated parts, and small precision components. Aluminum (ADC12/A380, cold chamber) suits lightweight, heat-dissipating, and structural parts. For the same shape, zinc is about 2.4× heavier than aluminum, and aluminum isn't as good for thin, precise appearance parts as zinc is.",
  },
  {
    q: "Is die casting the right call at around 2,000 units a year?",
    a: "The break-even volume is roughly 3,000 units/year. Below 1,000 units, mold amortization dominates the unit price, making CNC machining or sand/investment casting more economical. In the 1,000–3,000 range, compare unit pricing across volume tiers before deciding.",
  },
  {
    q: "Can you make hermetic (leak-proof) parts?",
    a: "Yes, but it's the hardest condition for die casting. It requires vacuum die casting, impregnation, and 100% leak testing, and yield drops to 70–85%. Make sure the quote accounts for yield correction and test costs, and nail down the post-processing scope first.",
  },
  {
    q: "Can zinc parts be anodized?",
    a: "No. Anodizing is an aluminum-only process. Zinc parts use plating (zinc/nickel) or powder coating instead — and once you factor in weight and strength requirements together, switching to aluminum is often the better call anyway.",
  },
  {
    q: "Are there extra costs beyond the mold itself?",
    a: "A separate trimming (die-cut) mold is needed alongside the main mold, which raises total investment by 20–30%. Post-processing (CNC, surface treatment, impregnation) makes up 30–50% of unit cost, so clarify whether the trimming mold is included and the post-processing scope when requesting a quote.",
  },
];

const DATA: ProcessLandingData = {
  eyebrow: "Die Casting",
  h1: "Die Casting: Aluminum or Zinc — Which Alloy Should You Choose?",
  heroImage: "/product-diecast.jpg",
  heroSub:
    "Alloy choice decides the process, press tonnage, and post-processing cost. Here are the practical numbers to check before you order.",
  answer:
    "Zinc for appearance/plated parts, aluminum for lightweight/heat-dissipating parts. Below 3,000 units/year, consider a different process.",
  answerPoints: [
    "Zinc = hot chamber. Aluminum/magnesium = cold chamber.",
    "Break-even volume: roughly 3,000 units/year",
    "Mold life: aluminum 80K–150K shots, zinc 500K–1M shots",
    "Mold cost: small single-cavity < mid-size < large multi-cavity. Mid-size runs about twice the small one",
  ],
  disclaimer:
    "Detailed quotes and conditions vary by product depending on material, size, quantity, geometry and post-processing.",
  blocks: [
    {
      kind: "table",
      eyebrow: "Alloys",
      title: "Which Alloy Fits Which Part?",
      intro: "Alloy choice determines the process — zinc runs hot chamber, while aluminum and magnesium run cold chamber.",
      columns: ["Alloy", "Density", "Tensile Strength", "Flow/Post-processing", "Typical Use"],
      rows: [
        ["ADC12 / A380 (Aluminum)", "2.70", "310–330 MPa", "Good, machines well", "Electronics housings, brackets, motor cases"],
        ["A383 (Aluminum)", "2.70", "300–320 MPa", "Excellent", "Complex, thin-walled, hot-crack-sensitive shapes"],
        ["AZ91D (Magnesium)", "1.81", "230–250 MPa", "Excellent, grind with care", "Laptop/camera housings"],
        ["AM60B (Magnesium)", "1.80", "220–240 MPa", "Good", "Parts needing impact resistance and ductility"],
        ["Zamak 3 (Zinc)", "6.60", "280–290 MPa", "Best, excellent plating/gloss", "Connectors, zippers, decorative hardware"],
        ["Zamak 5 (Zinc)", "6.60", "330–350 MPa", "Excellent", "Parts needing threads or extra strength"],
      ],
      note:
        "Raw material cost tracks aluminum, zinc and magnesium market prices and swings widely, so quotes include a raw-material indexation clause and a validity period (15–30 days).",
    },
    {
      kind: "cards",
      eyebrow: "Selection",
      title: "Weight, Appearance, or Strength — Which Comes First?",
      intro: "When the three requirements conflict, decide based on the final product's use environment and planned post-processing.",
      items: [
        {
          title: "Weight first → magnesium",
          body: "AZ91D has a density of 1.81 — about two-thirds that of aluminum. But corrosion and dust-handling burdens are higher, so post-treatment (coating) terms need to be settled first, and domestic (Korean) order volume is limited.",
        },
        {
          title: "Appearance/plating first → zinc",
          body: "Zamak 3/5 flows best, making it ideal for 0.5–0.8mm thin walls, precise shapes, and plated gloss finishes. But at density 6.6, it's 2.4× the weight of aluminum for the same shape.",
        },
        {
          title: "Strength/heat dissipation first → aluminum",
          body: "ADC12/A380 is the general-purpose choice; A383 offers better flow and hot-crack resistance. Zinc parts over 1.5kg are worth reviewing for a switch to aluminum.",
        },
        {
          title: "Check surface-treatment constraints first",
          body: "Anodizing is aluminum-only. If an anodizing request comes in for a zinc part, substitute plating (zinc/nickel) or powder coating.",
        },
        {
          title: "Threads aren't cast directly",
          body: "Die casting doesn't form threads directly — they're added afterward by tapping or inserts (self-tapping, Heli-Coil). Leaving this cost out of a quote can throw unit pricing off by 2–3×.",
        },
        {
          title: "Thin + complex + high-strength, all at once",
          body: "That combination usually calls for aluminum forging, sheet metal, or CNC rather than die casting. Flagging this at the request stage saves both cost and time.",
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Volume",
      title: "How Much Volume Justifies Die Casting?",
      intro: "There's a volume range where mold amortization dominates unit price. Index figures below are for a 100g aluminum part.",
      columns: ["Annual Volume", "Mold Amortization", "Unit Cost Index", "Verdict"],
      rows: [
        ["1,000 units", "Very high", "3.0–4.0", "Mold cost dominates — consider CNC or expendable-mold casting alternatives"],
        ["5,000 units", "High", "1.8–2.2", "Conditionally viable"],
        ["10,000 units", "Moderate", "1.3–1.5", "Good fit for die casting"],
        ["50,000 units", "Low", "1.05–1.15", "Competitive unit pricing"],
        ["100,000+ units", "Negligible", "1.0 (baseline)", "Material, cycle time, and post-processing drive cost"],
      ],
      note: "Below 1,000 units, mold amortization dominates the unit price. That range fits CNC machining or sand/investment casting better.",
    },
    {
      kind: "table",
      eyebrow: "Design Rules",
      title: "How Do You Set Wall Thickness, Draft, and Bosses?",
      intro: "Moldable wall thickness and draft vary by alloy. Most shrinkage porosity and warping trace back to this table.",
      columns: ["Item", "Aluminum", "Zinc", "Magnesium"],
      rows: [
        ["Standard wall thickness", "2.0–4.0mm", "0.8–2.0mm", "1.5–3.0mm"],
        ["Minimum wall thickness", "1.0–1.5mm", "0.5–0.8mm", "1.0–1.2mm"],
        ["Wall thickness variation", "within ±25%", "within ±30%", "within ±25%"],
        ["External draft", "1–2°", "0.5–1.5°", "1–2°"],
        ["Internal draft", "2–3°", "1–2°", "2–3°"],
        ["Minimum corner radius", "0.5–1.0mm", "0.3–0.5mm", "0.5–1.0mm"],
        ["Bosses", "OD = 2–2.5× ID", "OD = 2–2.5× ID", "OD = 2–2.5× ID"],
        ["Rib thickness", "0.6–0.8× wall thickness", "0.6–0.8× wall thickness", "0.6–0.8× wall thickness"],
      ],
      note:
        "Uneven wall thickness causes shrinkage porosity. Thick sections are cored out or cooled locally (jetting), and that cost feeds directly into mold price. Hermetic (leak-proof) requirements need vacuum die casting + impregnation + leak testing, and yield drops to 70–85%.",
    },
    {
      kind: "steps",
      eyebrow: "Tonnage",
      title: "How Do You Size Press Tonnage?",
      intro: "F(kN) = molding pressure (MPa) × projected area (cm²) × 0.1 × safety factor (1.1–1.3) — and then check the mold physically fits the press.",
      items: [
        {
          title: "Calculate projected area",
          body: "Add 30–40% to the part's projected area for runners and overflow, then multiply by cavity count.",
        },
        {
          title: "Determine molding pressure",
          body: "Zinc typically 20–30 MPa, aluminum 40–60 MPa, magnesium 30–70 MPa. Thin-walled or hermetic parts use the upper end.",
        },
        {
          title: "Example — aluminum bracket, 1 cavity",
          body: "200×150mm = 300cm², +30% margin → 390cm². 40MPa × 390 × 0.1 × 1.2 = 1,872kN ≈ 191 tons → select a 250-ton press.",
        },
        {
          title: "Example — zinc connector, 4 cavities",
          body: "80cm² per cavity, +30% margin → 104cm² × 4 = 416cm². 20MPa × 416 × 0.1 × 1.2 = 998kN ≈ 102 tons → select a 125–160-ton press.",
        },
        {
          title: "Verify the mold physically fits",
          body: "Even when tonnage checks out, tie-bar spacing, platen size, and mold-opening stroke often can't fit the mold.",
        },
        {
          title: "Shot weight & fill ratio",
          body: "Total shot weight should stay within 70–80% of the press's max shot capacity, and sleeve fill ratio should be 50–70% for stability. Too low mixes in gas.",
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Post-processing",
      title: "Why Does Post-processing Account for Half the Cost?",
      intro: "Die casting doesn't end at the casting step. Counting the machined faces and surface-treatment requirements on the drawing is the key to quote accuracy.",
      columns: ["Post-process", "Relative Cost Level", "Key Consideration"],
      rows: [
        ["Trimming/deburring", "Low", "Needs a separate die-cut mold (20–30% of total investment)"],
        ["Shot blasting", "Low", "Surface uniformity"],
        ["Additional CNC machining", "High", "Depends on machined area/tolerance"],
        ["Anodizing (Type II)", "Medium–high", "Aluminum only"],
        ["Powder coating", "Medium", "Specify pre/post-paint dimensional basis on the drawing"],
        ["Plating (zinc/nickel)", "Medium", "Zinc part appearance"],
        ["Impregnation", "Low", "Required for hermetic parts"],
        ["Leak testing", "Low–medium", "100% inspection condition"],
      ],
      note:
        "Post-processing is 30–50% of unit cost. Whether a trimming mold is included swings total investment by 20–30% — always confirm this when requesting a quote.",
    },
    {
      kind: "table",
      eyebrow: "Mold & Lead Time",
      title: "What Are Mold Life, Cost, and Lead Time?",
      intro: "Die-casting molds standardly use hot-work tool steel (SKD61) that withstands high heat and pressure.",
      columns: ["Item", "Standard"],
      rows: [
        ["Standard steel grade", "SKD61 (H13), 44–48 HRC · nitriding/PVD coating extends life 1.5–3×"],
        ["Mold life", "Aluminum 80K–150K shots / Zinc 500K–1M / Magnesium 100K–200K"],
        ["Mold cost level", "Small single-cavity < mid-size < large multi-cavity. Mid-size runs about twice the small one; large multi-cavity goes further"],
        ["Structural surcharges", "Each slide +20–25% of base mold cost, insert cores less"],
        ["Multi-cavity", "2 cavities 1.6–2×, 4 cavities 2.5–3.5×"],
        ["Vacuum system", "+30–40% of base mold cost (for porosity/hermetic requirements)"],
        ["Trimming mold", "+20–30% of total investment (built separately from the main mold)"],
        ["Build time", "6–12 weeks + trial shots · a new mold inside 4 weeks is effectively not possible"],
      ],
      note:
        "Per-mold output is aluminum 80K shots × 2 cavities = 160K units. Beyond that, you need a second mold or a higher-durability grade.",
    },
  ],
  faqTitle: "Frequently Asked Questions Before Ordering Die Casting",
  faq: FAQ,
  related: [
    {
      href: "/en/ai-analysis",
      label: "Free AI Manufacturing Analysis",
      desc: "Upload a drawing (STP, STEP, DXF, DWG) and our AI analyzes shape, dimensions, material, and manufacturing method, then routes it into a quote request.",
    },
    {
      href: "/en/process/injection-molding",
      label: "Injection Molding Guide",
      desc: "For plastic parts, check mold selection by volume and shrinkage/tolerance standards.",
    },
    {
      href: "/en/portfolio",
      label: "Portfolio",
      desc: "See a precision-object project that combines die casting with machining, among others.",
    },
    {
      href: "/en/process",
      label: "Full Process Overview",
      desc: "See where mold-making and mass production fit in our 9-step process, from planning to shipping.",
    },
  ],
  ctaTitle: "Find Out Which Process Fits Your Metal Part",
  ctaBody: "Upload your drawing and we'll analyze the manufacturing method and process for free, including an aluminum/zinc/magnesium comparison in consultation.",
};

export const metadata: Metadata = pageMetadata({
  title: "Die Casting: Aluminum or Zinc — Which Alloy Should You Choose? | HANDYHAND",
  description:
    "Alloy selection criteria for aluminum, zinc, and magnesium, the tonnage formula, wall-thickness and draft design rules, unit-cost structure by volume, and trimming/post-processing costs — practical standards for ordering die casting.",
  path: PATH,
  alternatePath: "/process/die-casting",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    serviceJsonLd({
      name: "Die Casting Mold Design, Tooling & Cast Mass Production",
      serviceType: "Die casting tooling and aluminium / zinc / magnesium die casting",
      description:
        "Die-casting mold design and tooling for aluminum (ADC12/A380), zinc (Zamak 3/5), and magnesium alloys, plus casting, trimming/CNC/surface-treatment post-processing, and quality control. Production runs at our partner factory in Guangdong, China, with quality control performed directly by our own team.",
      path: PATH,
    }),
    faqPageJsonLd(FAQ, PATH),
    breadcrumbJsonLd([
      { name: "Home", path: "/en" },
      { name: "Process", path: "/en/process" },
      { name: "Die Casting", path: PATH },
    ]),
  ],
};

export default function DieCastingPageEn() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ProcessLandingEn data={DATA} />
    </>
  );
}
