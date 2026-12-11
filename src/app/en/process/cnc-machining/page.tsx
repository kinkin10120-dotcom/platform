import type { Metadata } from "next";
import ProcessLandingEn, { type ProcessLandingData } from "@/components/ProcessLandingEn";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbJsonLd, faqPageJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";

const PATH = "/en/process/cnc-machining";

/**
 * English version of src/app/process/cnc-machining/page.tsx. Figures and thresholds are
 * carried over unchanged from the Korean source (documents/기술지식/04_CNC_기계가공.md,
 * 05_수주판단_체크리스트.md) — only the language changes. The site publishes no unit prices, so
 * currency is not used here: cost is described as structure and relative level only.
 */

const FAQ = [
  {
    q: "Is CNC cheaper than injection molding at 100 units?",
    a: "Start with the material. For metal parts, CNC is usually the better call up to around 100 units. For plastic parts, setup cost spreads out at 100 units, bringing per-unit cost down 30–40% versus a single unit — but that still needs to be compared against an aluminum prototype mold (3–5 weeks) under the same conditions. Once plastic volume passes 300 units, injection molding becomes cheaper.",
  },
  {
    q: "Is 5-axis always more precise than 3-axis?",
    a: "No. 5-axis's real strength is finishing complex curved surfaces and 5-face machining in a single setup. Because errors don't accumulate across re-fixturing, it holds ±0.01–0.02mm more reliably. If the part is mostly flat faces and pockets, 3-axis is enough — 5-axis adds programming and inspection effort that drives up cost.",
  },
  {
    q: "The drawing calls out ±0.01mm everywhere — do we just quote it as-is?",
    a: "Quoting it as-is runs 1.8–2.5× the cost. Blanket ±0.01mm is often over-specified. Keeping tight tolerance only on functional, mating dimensions and relaxing the rest to a general tolerance (ISO 2768-m) cuts the quote significantly. With no datums called out, there's no inspection pass/fail criteria either — we flag this before quoting.",
  },
  {
    q: "Why does stainless steel cost more than aluminum?",
    a: "Machining time runs 3.5–5.5× longer. SUS 304 and 316 work-harden heavily, dulling the cutting edge quickly and causing chatter — so cutting conditions have to be set conservatively with heavy coolant. Titanium runs 6–10× longer, and not many Korean shops will even take it on.",
  },
  {
    q: "Does anodizing change part dimensions?",
    a: "Yes. The coating grows 5–25μm thick (25–150μm for hard anodizing) on the surface. Whether the drawing's dimensions are pre- or post-coating changes the fit, so note the basis when requesting a quote. Threaded areas are masked off.",
  },
];

const DATA: ProcessLandingData = {
  eyebrow: "CNC Machining",
  h1: "CNC Machining: Where's the Line Between 3-Axis and 5-Axis?",
  heroImage: "/process-cnc.jpg",
  heroAlt: "Metal part being CNC-turned — 3-axis and 5-axis CNC machining",
  heroSub:
    "Adding one axis nearly doubles the hourly rate. Check whether the shape actually requires 5-axis first, and the answer comes quickly.",
  answer:
    "5-axis only when complex curves or 5 faces need to be machined in a single setup. Flat faces and pockets are cheaper and faster on 3-axis.",
  answerPoints: [
    "Tolerance bands: general ±0.1mm, commercial ±0.05mm, precision ±0.02mm, high-precision ±0.01mm.",
    "Hourly rate: 5-axis runs about double 3-axis — plus setup, CAM and inspection effort.",
    "Unit price for 1 piece vs. 100 pieces can differ by more than 3×.",
    "Lead time: 1–4 weeks. Specialty materials or post-processing add 1–2 weeks.",
  ],
  disclaimer:
    "Detailed quotes and conditions vary by product depending on material, size, quantity, geometry and post-processing.",
  blocks: [
    {
      kind: "table",
      eyebrow: "Fit",
      title: "When Is CNC the Right Answer?",
      intro:
        "CNC excels at precise, low-volume parts without a mold. Past a certain volume, other processes get cheaper — our job is to calculate exactly where that line sits and say so.",
      columns: ["Situation", "CNC", "Alternative"],
      rows: [
        ["1–50 units, no mold", "Best fit", "3D printing (form check only)"],
        ["50–300 units, plastic", "Cost rises", "Vacuum casting · aluminum prototype mold"],
        ["300+ units, plastic", "Not a fit", "Injection molding"],
        ["Low-volume metal structural parts", "Best fit", "Casting (at higher volume)"],
        ["Mold cores/inserts", "Required", "-"],
        ["Sheet-metal brackets", "Expensive", "Laser cutting + bending"],
        ["Ultra-precision, hardened steel (HRC 50+)", "Combine with grinding/wire-cut", "EDM"],
      ],
      note:
        "Once the same part runs past 100 units repeatedly, compare CNC unit cost against a prototype mold or injection molding under the same conditions. Past 300 units of plastic, CNC stops being the answer.",
    },
    {
      kind: "image",
      eyebrow: "Chart",
      title: "How We Pick an Axis Count by Shape",
      intro:
        "When a drawing comes in, we first see which box the shape falls into. If it fits cleanly into one box, there's no reason to add axes.",
      items: [
        {
          src: "/process-guide-cnc-axis.png",
          alt: "Diagram of CNC machining method selection by shape — 3-axis milling, turning, 5-axis milling, wire-cut, laser cutting",
          caption: "Flat faces and pockets → 3-axis. Cylindrical → turning. Complex curves and 5 faces → 5-axis. Hardened steel → wire-cut, EDM, or grinding.",
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Axis",
      title: "3-Axis, 4-Axis, or 5-Axis — Which One Cuts It?",
      intro:
        "Only add axes when the shape demands it. Flat faces and pockets alone are cheapest on 3-axis. Milling a cylindrical part instead of turning it costs 3–5× more.",
      columns: ["Process", "Principle", "Application", "Tolerance", "Notes"],
      rows: [
        ["3-axis milling", "Linear X/Y/Z", "Flat faces, pockets, profiles, holes", "±0.02–0.05", "Cheapest; 5 faces need multiple setups"],
        ["4-axis milling", "3-axis + rotation (A)", "Cylindrical faces, multi-face machining, multi-angle drilling", "±0.02", "Fewer setups"],
        ["5-axis milling", "3-axis + 2 rotations", "Complex curves, undercuts, 5 faces in 1 setup", "±0.01–0.02", "Extra programming/inspection effort"],
        ["CNC turning", "Workpiece rotation + cutting tool", "Cylinders, shafts, rings, threads", "±0.01–0.025", "Ra 0.4–1.6"],
        ["Turn-mill", "Turning + milling combined", "Complex shapes, 1 setup", "±0.01–0.02", "Favors shaft-type parts"],
        ["Wire-cut EDM", "Wire electrical discharge", "Through-features, mold corners/inserts", "±0.005–0.01", "Can machine hardened steel"],
        ["EDM (sinker)", "Electrode discharge", "Deep ribs, corners, text, fine features", "±0.01–0.02", "Electrode cost is separate"],
        ["Grinding", "Grinding wheel", "Hardened steel, precision faces, shafts", "±0.002–0.005", "Ra 0.2–0.8"],
      ],
      note:
        "Hardened steel (HRC 50+) isn't cut with carbide tooling. We use wire-cut, EDM, or grinding — cutting it directly burns through tool cost first.",
    },
    {
      kind: "table",
      eyebrow: "Material",
      title: "How Many Times Does Material Change Machining Time?",
      intro:
        "Switch only the material and the quote can change by several times for the same shape. Stainless and titanium are different materials when it comes to 'possible' versus 'affordable.'",
      columns: ["Material", "Machinability Index", "Machining Time Multiplier (AL=1.0)", "Watch Out For"],
      rows: [
        ["AL 6061-T6", "300–400", "1.0", "General-purpose, anodizes well, watch chip evacuation"],
        ["AL 7075-T6", "250–350", "1.2", "High strength; anodizing can discolor unevenly / warp"],
        ["Brass C360", "100", "0.8", "Best machinability; watch burrs/chips"],
        ["S45C", "60–70", "2.0–2.5", "General carbon steel; warps after heat treatment"],
        ["SUS 304", "40–50", "3.5–5.0", "Work-hardens, dulls tools fast, chatters; needs heavy coolant"],
        ["SUS 316 / 316L", "35–45", "4.0–5.5", "Gummier than 304; medical/marine use"],
        ["SKD11 (soft)", "40–50", "3.0–4.0", "Grind/EDM after heat treatment"],
        ["POM · PC", "150–500", "0.7–1.0", "Heat distortion/burrs; PC prone to stress cracking"],
        ["Ti-6Al-4V", "20–30", "6–10", "Low speed, heavy coolant, extreme tool wear"],
      ],
      note:
        "Not many Korean shops take on titanium or Inconel. Plan schedule and pricing conservatively, and lock in a shop before finalizing the quote.",
    },
    {
      kind: "table",
      eyebrow: "Tolerance",
      title: "How Much Does Tightening Tolerance Raise Cost?",
      intro:
        "Tolerance is cost. Tightening from commercial-grade to ±0.01mm runs 1.8–2.5×, because machining time, inspection time, and defect rate all climb together.",
      columns: ["Grade", "Example Spec", "How It's Achieved", "Cost Impact"],
      rows: [
        ["General (rough)", "±0.2–0.5", "First-pass machining", "Baseline"],
        ["Commercial", "±0.05–0.1", "Standard CNC", "1.0–1.2×"],
        ["Precision", "±0.02", "Precision CNC, temperature control", "1.3–1.8×"],
        ["High-precision", "±0.01", "Precision CNC + CMM inspection", "1.8–2.5×"],
        ["Ultra-precision", "±0.005 or tighter", "Grinding/lapping, temperature-controlled room", "3× or more"],
      ],
      note:
        "ISO 2768-m general tolerance is ±0.2 for 6–30mm, ±0.3 for 30–120mm, ±0.5 for 120–400mm. If ±0.01mm is called out across the whole drawing, we check first whether that's over-specified — with no datums, there's no inspection pass/fail basis either.",
    },
    {
      kind: "image",
      eyebrow: "Chart",
      title: "How Much Does Each Tolerance Step Raise the Quote?",
      intro:
        "Relative cost by tolerance grade, indexed to general tolerance = 1.0. ±0.01mm runs 1.8–2.5×, and ±0.005mm runs 3× or more.",
      items: [
        {
          src: "/process-guide-cnc-tolerance.png",
          alt: "Bar chart of relative cost increase by CNC machining tolerance grade",
          caption: "Commercial ±0.05–0.1 is 1.0–1.2×, precision ±0.02 is 1.3–1.8×, high-precision ±0.01 is 1.8–2.5×.",
        },
      ],
    },
    {
      kind: "table",
      eyebrow: "Cost",
      title: "Why Is There Such a Gap Between a Quote for 1 and a Quote for 100?",
      intro:
        "Setup accounts for about half of CNC cost. Quoting 1 unit and 10 units at the same unit price is a straight loss.",
      columns: ["Volume", "Unit Cost Index (1 unit = 100%)", "Notes"],
      rows: [
        ["1 unit", "100%", "Setup cost fully absorbed by 1 unit"],
        ["5 units", "75–85%", "Setup starts spreading out"],
        ["10 units", "60–70%", "Below 10 units, setup is still about half the unit cost"],
        ["50 units", "40–50%", "Tool changes/measurement time become a bigger share"],
        ["100 units", "30–40%", "Setup cost becomes nearly negligible"],
        ["500+ units", "25–35%", "Material, tooling, and automation start to matter"],
      ],
      note:
        "Unit cost = material cost + (setup cost ÷ volume) + machining cost + post-processing + inspection + 15–25% overhead/margin. Material loss rate runs 20–60% depending on shape. Setup runs 20–40 minutes for one 3-axis face, +15–30 minutes per added face, and 60–120 minutes at once for 5-axis.",
    },
    {
      kind: "image",
      eyebrow: "In the shop",
      title: "A Turning Job, and a Part Finished Entirely on CNC",
      intro:
        "Shaft-type parts are turned. The case below is our own product, machined down from a block of stainless steel.",
      items: [
        {
          src: "/process-cnc.jpg",
          alt: "Close-up of a metal part being CNC-turned",
          caption: "Cylinders, shafts, and threads are a turning job. Milling the same shape instead costs 3–5× more.",
        },
        {
          src: "/portfolio-handywatch-1.png",
          alt: "Stainless steel HandyWatch case made by CNC machining",
          caption: "The HandyWatch case — our own product, machined and finished from raw stainless steel on CNC equipment.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Drawing Check",
      title: "What Are the Red Flags on a Drawing?",
      intro:
        "Parts that can't be machined, or that spike in cost, usually come down to three things: a 4:1 depth-to-diameter ratio, internal corner radii, and thin walls.",
      items: [
        {
          title: "Over-specified tolerance",
          body: "Blanket ±0.01mm with no datums called out is over-specified. Confirm which dimensions are actually functional and ask for general tolerances to be noted explicitly.",
        },
        {
          title: "Thin walls",
          body: "Aluminum under 0.8mm, stainless under 1.0–1.5mm, need fixturing and sacrificial material. Uncontrolled vibration throws dimensions off.",
        },
        {
          title: "Deep pockets",
          body: "A depth-to-diameter ratio past 4:1 deflects the tool. That needs 5-axis or EDM, or redesigning the shape into separate features.",
        },
        {
          title: "Tool access",
          body: "If an internal corner radius is smaller than the tool radius, it needs split machining — costs climb fast here.",
        },
        {
          title: "Post-processing dimensional basis",
          body: "Anodizing grows a 5–25μm coating. Whether the drawing is pre- or post-coating changes the fit. Threaded areas get masked.",
        },
        {
          title: "Unspecified material grade",
          body: "Just writing \"aluminum\" leaves the quote unstable, since 6061 and 7075 differ in both cost and machinability. We need the exact spec.",
        },
      ],
      note:
        "HANDYHAND handles everything from mold cores and inserts to precision aluminum/stainless parts and sheet-metal brackets. Our MIDLAND (US two-way radio) parts have over 5 million units in cumulative production.",
    },
    {
      kind: "steps",
      eyebrow: "Lead Time",
      title: "How Long From Quote to Shipment?",
      intro: "1–4 weeks. If material confirmation slips, everything downstream slips with it.",
      items: [
        {
          title: "Quote & DFM (1–3 days)",
          body: "We review the drawing and 3D model for axis count, number of setups, and tolerance risk. Fixing shape and tolerance issues here saves the most cost.",
        },
        {
          title: "Material procurement (1–5 days)",
          body: "6061 or SUS304 typically take 1–2 days; specialty materials can take up to 2 weeks. A late spec decision pushes the whole schedule back.",
        },
        {
          title: "Machining (2–10 days)",
          body: "Depends on volume and complexity. 5-axis and complex shapes carry extra CAM programming and simulation time.",
        },
        {
          title: "Post-processing (2–7 days)",
          body: "Heat treatment, anodizing, plating, powder coating, marking. Heat treatment causes distortion that needs correction.",
        },
        {
          title: "Inspection & shipping (1–2 days)",
          body: "We measure dimensions and prepare an FAI or CMM report before shipping. 100% inspection adds inspection cost and time.",
        },
      ],
      note:
        "Total 1–4 weeks; specialty materials or post-processing add 1–2 weeks. A complex single part with a 3-day deadline isn't possible without a rush surcharge — we'll say so up front.",
    },
    {
      kind: "image",
      eyebrow: "Case",
      title: "A Case Combining Die Casting and Machining",
      intro:
        "Metal objects rarely finish in a single process. Casting sets the shape, then machining and surface treatment bring it to final finish.",
      items: [
        {
          src: "/portfolio-foundfoundied-1.png",
          alt: "Found/Founded metal object mass-produced by combining die casting and CNC machining",
          caption: "A Found/Founded object — a case that combined die casting and machining to reach mass production.",
        },
      ],
    },
  ],
  faqTitle: "Frequently Asked Questions Before Ordering CNC Machining",
  faq: FAQ,
  related: [
    {
      href: "/en/ai-analysis",
      label: "Free AI Manufacturing Analysis",
      desc: "Upload a drawing (STP, STEP, DXF, DWG) and we'll analyze shape, dimensions, material, manufacturing method, and expected process, then route it into a quote request.",
    },
    {
      href: "/en/process/silicone-mold",
      label: "Silicone Mold Guide",
      desc: "How mold life and cost structure work when replicating 3–20 units from a CNC-machined master.",
    },
    {
      href: "/en/process/die-casting",
      label: "Die Casting Guide",
      desc: "Once metal part volume passes roughly 3,000 units/year, casting wins out. Alloy selection and tonnage sizing.",
    },
    {
      href: "/en/portfolio",
      label: "Portfolio",
      desc: "MIDLAND's 5 million+ cumulative units, the HandyWatch CNC case, and Found/Founded machined objects.",
    },
  ],
  ctaTitle: "Find Out If Your Drawing Needs 3-Axis or 5-Axis",
  ctaBody:
    "Upload your drawing and we'll review shape, tolerance, and material for free, then tell you the axis count and expected process. Upload directly at https://handyhand.co.kr/en/ai-analysis.",
};

export const metadata: Metadata = pageMetadata({
  title: "CNC Machining: Where's the Line Between 3-Axis and 5-Axis? | HANDYHAND",
  description:
    "Complex curves and 5-face machining call for 5-axis; flat faces and pockets call for 3-axis. Tolerance and hourly rate by axis count, machining-time multipliers by material (stainless 3.5–5.5×), cost multipliers by tolerance grade, unit pricing by volume, drawing red flags, and 1–4 week lead times.",
  path: PATH,
  alternatePath: "/process/cnc-machining",
});

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    serviceJsonLd({
      name: "CNC Machining (3/4/5-Axis Milling, Turning) Low-Volume Precision Parts",
      serviceType: "CNC machining (3/4/5-axis milling, turning) and low-volume precision parts",
      description:
        "Precision low-volume machining across 3-, 4-, and 5-axis milling, turning, turn-milling, wire-cut EDM, EDM, and grinding. Covers mold cores and inserts, aluminum/stainless structural parts, prototype machining, and post-processing (anodizing, heat treatment).",
      path: PATH,
    }),
    faqPageJsonLd(FAQ, PATH),
    breadcrumbJsonLd([
      { name: "Home", path: "/en" },
      { name: "Process", path: "/en/process" },
      { name: "CNC Machining", path: PATH },
    ]),
  ],
};

export default function CncMachiningPageEn() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <ProcessLandingEn data={DATA} />
    </>
  );
}
