/**
 * Shared FAQ data between the visible /en/service FAQ (ServiceClient.tsx) and the
 * FAQPage JSON-LD (page.tsx). Kept in a plain module (not "use client") so a server
 * component can import it — importing a data export from a "use client" file wraps it
 * in a client reference proxy on the server, which breaks array methods like .map().
 */
export const FAQS = [
  {
    q: "Is there a fee for quote consultations or initial advice?",
    a: "No, it's free. Tell us about your product and where you are in development, and we'll point you to the right service.",
  },
  {
    q: "Is the AI manufacturing analysis free?",
    a: "Yes, it's free. Upload a drawing (STP, STEP, DXF, DWG, etc.) and our AI will analyze how to manufacture it.",
  },
  {
    q: "My design or engineering is already done — can I just outsource production?",
    a: "Yes. Through our manufacturing sourcing & management service, HANDYHAND can step in at your current stage and take charge of just factory sourcing and production management.",
  },
  {
    q: "How long does development usually take?",
    a: "It depends on the product's complexity, materials, and production volume. Share your drawing or idea with us and we'll give you an accurate timeline in consultation.",
  },
  {
    q: "Is there a minimum order quantity (MOQ)?",
    a: "It varies by product and manufacturing method (injection molding, CNC, die casting, etc.). We'll advise the right minimum quantity for your product in consultation.",
  },
  {
    q: "How is quality managed for production in China?",
    a: "Our own QC staff, based at HANDYHAND's office in Guangdong, China, directly oversee the entire production process at partner factories. Progress is shared in real time through the HANDYWORKS platform.",
  },
  {
    q: "Can this be tied to government programs like the Startup Growth Package or TIPS?",
    a: "Yes. We run a dedicated service that manages product development deliverables and supporting documents to match your program's business plan milestones.",
  },
  {
    q: "Can you help launch a crowdfunding campaign like Wadiz?",
    a: "Yes. Our team, made up of former Wadiz Partners and funding planners, supports everything from product development to campaign page planning, reward tiers, and post-campaign reward production scheduling.",
  },
  {
    q: "Can I work directly with an industrial designer?",
    a: "Yes, HANDYHAND's partner designers can handle exterior design turnkey.",
  },
  {
    q: "Can we sign an NDA?",
    a: "Yes. Just ask, and we'll sign an NDA first before you share any drawings or ideas with us.",
  },
];
