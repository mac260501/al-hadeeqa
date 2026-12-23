import { buildWhatsAppUrl } from "../constants/contact";
import { WaIcon } from "../components/icons";
import { articleSchema, breadcrumbSchema, faqSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import ServiceFAQItem from "../sections/ServiceFAQItem";

const BLOG_WATERPROOFING_FAQS = [
  {
    q: "What should I check first after flooding in my Dubai villa?",
    a: "Start with roof drains — blocked drains are the primary cause of storm flooding on flat roofs. Clear debris, then document ceiling stains, basement walls, and balcony drains with photos. Contact a waterproofing contractor within days, not weeks, to prevent mould and structural degradation.",
  },
  {
    q: "Why do flat roofs fail in Dubai after heavy rain?",
    a: "Flat roofs in Dubai fail from UV degradation of membrane surfaces, thermal expansion cracking at joints and penetrations, blocked drainage causing ponding, and poor detailing around AC units and parapets. A single heavy storm exposes years of gradual deterioration.",
  },
  {
    q: "How do I choose a waterproofing contractor in Dubai?",
    a: "Look for a contractor with a Dubai construction license (not just a maintenance trade licence), written warranty documentation, ISO certification, an in-house crew rather than subcontractors, and verifiable references from similar villa or basement projects.",
  },
];

export default function BlogWaterproofingChecklist({ onContact }) {
  const BASE_URL = "https://alhadeeqacontracting.com";
  const pageUrl = `${BASE_URL}/blog/dubai-floods-march-2026-villa-waterproofing-checklist`;
  const waUrl = buildWhatsAppUrl("Hi Al Hadeeqa, I'd like to book a free post-storm inspection for my villa.");

  const meta = usePageMeta({
    title: "Dubai's March 2026 Floods: What Villa Owners Should Inspect Right Now | Al Hadeeqa Contracting",
    description: "After the March 26–28 2026 Dubai floods, villa owners should act fast. Our checklist covers roof drains, ceiling stains, basement walls, and when to call a professional waterproofing contractor.",
    canonical: pageUrl,
    schemas: [
      articleSchema({
        headline: "Dubai's March 2026 Floods: What Villa Owners Should Inspect Right Now",
        description: "After the March 26–28 2026 Dubai floods, villa owners should act fast. Our checklist covers roof drains, ceiling stains, basement walls, and when to call a professional waterproofing contractor.",
        url: pageUrl,
        datePublished: "2026-03-29",
        keywords: "waterproofing Dubai, villa roof leak, flat roof waterproofing, basement waterproofing, Dubai floods 2026, post-storm inspection",
        about: {
          "@type": "Service",
          name: "Waterproofing Services",
          provider: { "@type": "Organization", "@id": "https://alhadeeqacontracting.com/#organization" },
          url: "https://alhadeeqacontracting.com/services/waterproofing",
        },
        mentions: [
          { "@type": "Thing", name: "Bituminous membrane waterproofing" },
          { "@type": "Thing", name: "Crystalline waterproofing" },
          { "@type": "Thing", name: "Polyurethane liquid waterproofing" },
          { "@type": "Thing", name: "Injection grouting" },
          { "@type": "Place", name: "Dubai, UAE" },
        ],
      }),
      faqSchema(BLOG_WATERPROOFING_FAQS),
      breadcrumbSchema([
        { name: "Home", url: BASE_URL },
        { name: "Blog", url: `${BASE_URL}/blog` },
        { name: "Dubai Floods March 2026 — Villa Waterproofing Checklist", url: pageUrl },
      ]),
    ],
  });

  const S = {
    page: { fontFamily: "'DM Sans', sans-serif", color: "#141f16" },
    hero: { background: "#132017", padding: "140px 64px 60px", borderBottom: "1px solid rgba(90,173,110,0.2)" },
    heroInner: { maxWidth: 800, margin: "0 auto" },
    eyebrow: { fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "#5aad6e", fontWeight: 700, marginBottom: 12 },
    h1: { fontFamily: "'Cormorant Garamond', serif", fontSize: 44, fontWeight: 700, color: "#fff", lineHeight: 1.1, marginBottom: 20 },
    meta: { fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 32 },
    content: { maxWidth: 800, margin: "0 auto", padding: "60px 64px" },
    h2: { fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, color: "#141f16", marginTop: 48, marginBottom: 16, paddingBottom: 10, borderBottom: "2px solid #5aad6e" },
    h3: { fontSize: 17, fontWeight: 700, color: "#141f16", marginTop: 28, marginBottom: 10 },
    p: { fontSize: 16, color: "#3d5c42", lineHeight: 1.9, marginBottom: 20 },
    ul: { paddingLeft: 20, marginBottom: 20 },
    li: { fontSize: 15, color: "#3d5c42", lineHeight: 1.8, marginBottom: 8 },
    callout: { background: "#f0f7f1", borderLeft: "4px solid #5aad6e", padding: "18px 24px", marginBottom: 24 },
    calloutText: { fontSize: 15, color: "#1a4a26", lineHeight: 1.8, margin: 0 },
    ctaBox: { background: "#1a4a26", padding: "40px 48px", textAlign: "center", marginTop: 48 },
    ctaTitle: { fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 700, color: "#fff", marginBottom: 12 },
    ctaSub: { fontSize: 15, color: "rgba(255,255,255,0.7)", marginBottom: 24 },
    ctaBtn: { display: "inline-flex", alignItems: "center", gap: 10, background: "#25d366", color: "#fff", textDecoration: "none", padding: "14px 28px", fontSize: 14, fontWeight: 700, letterSpacing: "0.06em" },
    faqSection: { maxWidth: 800, margin: "0 auto", padding: "0 64px 60px" },
  };

  return (
    <div style={S.page}>
      {meta}

      <section style={S.hero}>
        <div style={S.heroInner}>
          <div style={S.eyebrow}>Al Hadeeqa Contracting — Waterproofing</div>
          <h1 style={S.h1}>Dubai's March 2026 Floods: What Villa Owners Should Inspect Right Now</h1>
          <p style={S.meta}>Published 29 March 2026 · 7 min read · Dubai, UAE</p>
        </div>
      </section>

      <div style={S.content}>
        <p style={S.p}>
          On 26–28 March 2026, Dubai, Sharjah, and Abu Dhabi experienced some of the heaviest rainfall in recent years. Streets flooded, basements filled, and villa roofs that had held up through years of summer heat were suddenly under the kind of sustained water pressure they were never designed to ignore.
        </p>
        <p style={S.p}>
          If your property took on water — or if you're not sure whether it did — now is the time to act. Water damage compounds quickly: mould establishes within 48–72 hours, and what starts as a damp ceiling can become a structural issue within weeks if left unaddressed.
        </p>
        <p style={S.p}>
          This checklist walks you through what to inspect, what the warning signs mean, and when to call a waterproofing contractor.
        </p>

        <h2 style={S.h2}>What should I check immediately after heavy rain?</h2>

        <h3 style={S.h3}>1. Roof drainage — the most common cause of storm flooding</h3>
        <p style={S.p}>
          Flat roofs in Dubai are designed to drain quickly, but drains block easily with sand, leaves, and debris. Check your roof drains first. If water is pooling on the roof surface, that standing water will find every weakness in the membrane — cracks, failed joints, deteriorated flashings.
        </p>
        <ul style={S.ul}>
          <li style={S.li}>Clear roof drains of any visible debris</li>
          <li style={S.li}>Check that drainpipes are flowing freely at ground level</li>
          <li style={S.li}>Look for ponding water more than 24 hours after rain stops — this indicates drainage failure</li>
        </ul>

        <h3 style={S.h3}>2. Ceiling stains — document before they dry</h3>
        <p style={S.p}>
          Ceiling stains are the most visible sign of a roof leak, but they often appear some distance from the actual leak point because water travels along roof structure before dropping through. Photograph every stain now — the pattern and location will help a contractor diagnose the source accurately.
        </p>
        <div style={S.callout}>
          <p style={S.calloutText}>
            <strong>Important:</strong> A stain that looks dry may be hiding active moisture in the slab above. A damp meter reading will confirm whether the issue is resolved or ongoing.
          </p>
        </div>

        <h3 style={S.h3}>3. Basement walls and floor — salt deposits and dampness</h3>
        <p style={S.p}>
          After heavy rain, groundwater levels rise. If your basement or lower-ground parking area shows white powdery deposits (efflorescence), damp patches on walls, or standing water, the waterproofing system is under hydrostatic pressure it can no longer resist.
        </p>
        <ul style={S.ul}>
          <li style={S.li}>White salt deposits on concrete indicate water has been passing through the wall</li>
          <li style={S.li}>Damp floor without obvious water source may indicate below-slab ingress</li>
          <li style={S.li}>Active seeping through cracks requires immediate attention — pressure will not reduce for days</li>
        </ul>

        <h3 style={S.h3}>4. Balconies, planters, and AC penetrations</h3>
        <p style={S.p}>
          Balcony drains and planter drainage need the same attention as roof drains. Blocked balcony drains flood the tanking and force water under the tile bed. AC unit penetrations through the roof membrane are frequently the entry point for leaks — check the surrounding area on the ceiling below for staining.
        </p>

        <h2 style={S.h2}>Why do flat roofs in Dubai fail after rain?</h2>
        <p style={S.p}>
          Dubai's climate creates a specific and punishing failure mechanism for flat roofs. The combination of extreme UV exposure during summer and sudden heavy rain events in winter means the waterproofing membrane goes through thermal expansion cycles far beyond what temperate climates produce.
        </p>
        <p style={S.p}>
          Most villa roof failures fall into one of four categories:
        </p>
        <ul style={S.ul}>
          <li style={S.li}><strong>UV degradation:</strong> Bituminous membranes without a UV-resistant topcoat become brittle over 5–8 years, developing surface cracks that allow water penetration</li>
          <li style={S.li}><strong>Thermal cracking at joints:</strong> Where two membrane sheets overlap, or where the membrane meets a parapet or AC plinth, thermal movement opens gaps that water exploits</li>
          <li style={S.li}><strong>Drainage failure:</strong> Poor fall design means water pools rather than draining, accelerating membrane deterioration</li>
          <li style={S.li}><strong>Penetration detailing failure:</strong> Pipe sleeves, drain collars, and AC brackets are the most common failure points — they require flexible detailing that re-seals as the structure moves</li>
        </ul>
        <p style={S.p}>
          A single storm reveals years of gradual deterioration. The roof was not "destroyed by the rain" — the rain found the damage that was already there.
        </p>

        <h2 style={S.h2}>When should I call a professional waterproofing contractor?</h2>
        <p style={S.p}>
          Call a professional if you have any of the following:
        </p>
        <ul style={S.ul}>
          <li style={S.li}>Active water ingress anywhere inside the property</li>
          <li style={S.li}>Ceiling staining that was not present before the storm</li>
          <li style={S.li}>Basement or lower-ground level showing new damp or standing water</li>
          <li style={S.li}>Visible membrane damage, blistering, or cracking visible from the roof</li>
          <li style={S.li}>A property over 8 years old that has never had a waterproofing inspection</li>
        </ul>
        <p style={S.p}>
          A proper inspection should include: physical inspection of the membrane surface, flashings, and all penetrations; a review of drainage design and drain condition; moisture readings inside the property; and a written diagnosis with system recommendation.
        </p>
        <div style={S.callout}>
          <p style={S.calloutText}>
            A quote that arrives without a site visit is not a quote — it is a guess. Any contractor quoting remotely from photos is not diagnosing your roof.
          </p>
        </div>

        <h2 style={S.h2}>What waterproofing systems are available and which is right for my situation?</h2>
        <ul style={S.ul}>
          <li style={S.li}><strong>Torch-applied bituminous membrane:</strong> The most proven system for flat roofs in the UAE. Two-layer application handles thermal movement and has a 30-year track record. Best for: complete roof replacement.</li>
          <li style={S.li}><strong>Liquid-applied polyurethane coating:</strong> Seamless application ideal for roofs with many penetrations and complex geometry. Adheres to existing substrate where condition permits. Best for: overcoating sound membranes, complex roofs.</li>
          <li style={S.li}><strong>Crystalline waterproofing:</strong> Applied as a slurry to concrete surfaces; reacts with moisture to form crystals that permanently block pores. Cannot be peeled off or damaged by hydrostatic pressure. Best for: basements, water tanks, below-slab applications.</li>
          <li style={S.li}><strong>Injection grouting:</strong> Used for active leaks in concrete walls and joints. Polyurethane or epoxy resin is injected under pressure, sealing cracks from the inside. Best for: emergency leak sealing, existing basement repairs without excavation.</li>
        </ul>

        <h2 style={S.h2}>How do I choose the right waterproofing contractor in Dubai?</h2>
        <p style={S.p}>
          The waterproofing market in Dubai includes many operators offering quick-fix coatings that will not last through another storm season. Here is what to check:
        </p>
        <ul style={S.ul}>
          <li style={S.li}><strong>Construction license, not just a maintenance trade licence:</strong> Waterproofing that involves membrane replacement, structural repair, or basement work requires a construction contractor licence from Dubai Economy</li>
          <li style={S.li}><strong>Written warranty with named system:</strong> A verbal promise is not a warranty. Ask for the warranty document before signing, and ask which membrane product and manufacturer is being used</li>
          <li style={S.li}><strong>ISO certification:</strong> ISO 9001 (quality management) and ISO 14001 (environmental management) indicate the company operates to documented standards</li>
          <li style={S.li}><strong>In-house crew:</strong> Contractors who subcontract the actual work lose accountability when something fails — ask directly whether the company's own crew will be on site</li>
          <li style={S.li}><strong>Site visit before quoting:</strong> Any contractor quoting from photos or a phone call is guessing at scope and price. A real waterproofing diagnosis requires physical inspection</li>
        </ul>
      </div>

      <div style={S.ctaBox}>
        <h2 style={S.ctaTitle}>Free Post-Storm Inspection</h2>
        <p style={S.ctaSub}>We're offering free roof and basement inspections across Dubai following the March 2026 storms. Our licensed team will assess, diagnose, and quote — no obligation.</p>
        <a href={waUrl} target="_blank" rel="noopener noreferrer" style={S.ctaBtn}>
          <WaIcon /> Book Your Free Inspection
        </a>
      </div>

      <div style={S.faqSection}>
        <div style={{ marginTop: 48 }}>
          <div style={{ fontSize: 12, letterSpacing: "0.22em", textTransform: "uppercase", color: "#1a4a26", fontWeight: 600 }}>Common Questions</div>
          <div style={{ width: 36, height: 2, background: "#1a4a26", margin: "12px 0 24px" }} />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 30, fontWeight: 700, color: "#141f16", marginBottom: 32 }}>
            Frequently asked.
          </h2>
          {BLOG_WATERPROOFING_FAQS.map((faq) => (
            <ServiceFAQItem key={faq.q} faq={faq} />
          ))}
        </div>
        <div style={{ marginTop: 40, paddingTop: 32, borderTop: "1px solid rgba(20,31,22,0.1)" }}>
          <p style={{ fontSize: 14, color: "#6b876f" }}>
            See the full waterproofing service page for pricing guidance, system details, and service breakdown:{" "}
            <a href="/services/waterproofing" style={{ color: "#1a4a26", fontWeight: 600 }}>Al Hadeeqa Waterproofing Services →</a>
          </p>
        </div>
      </div>
    </div>
  );
}
