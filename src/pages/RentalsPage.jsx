import { useState } from "react";
import FilterChips from "../components/FilterChips";
import SiteVideo from "../components/SiteVideo";
import { rentalFAQs } from "../data/faqs";
import { fleet, rateCardPdf } from "../data/fleet";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import { answeredFaqs, DashList, FaqSection, FactStrip, PhotoBandSide, Section, SectionHead, StepsRow } from "../sections/Blocks";
import ContactBlock from "../sections/ContactBlock";
import RelatedServices from "../sections/RelatedServices";
import ServiceHero from "../sections/ServiceHero";
import { color, container, type } from "../styles/tokens";

const URL = "https://alhadeeqacontracting.com/rentals";
const DESCRIPTION =
  "Loaders, trucks, pumps and plant that we own, maintain and use on our own sites. Hired in Dubai by the day, week or month, with or without an operator.";

const CATEGORIES = ["Earthmoving", "Trucks", "Concrete & lifting", "Pumps & power", "Access"];

const FACTS = [
  { title: "Day, week or month", text: "Flexible hire periods, with lower rates on longer terms." },
  { title: "With or without operator", text: "Our operators, or yours if they are licensed." },
  { title: "Delivered to site", text: "Transport to and from your site across Dubai is included." },
  { title: "Same-day confirmation", text: "Tell us the machine and the dates. We confirm the same day." },
];

const STEPS = [
  { title: "Tell us what you need", text: "Call or WhatsApp with the machine, the dates and where the site is." },
  { title: "We confirm availability", text: "Same-day confirmation of the machine and the delivery slot." },
  { title: "Delivered to site", text: "Transported, set up and ready to work." },
  { title: "Extend, swap or return", text: "Keep it longer, change machine or hand it back. We collect." },
];

const FORM_FIELDS = [
  [
    { name: "equipment", label: "Equipment", type: "select", options: [...fleet.map((machine) => machine.name), "Other"] },
    { name: "period", label: "Hire period", type: "select", options: ["A day", "A week", "A month or more"] },
  ],
  [
    { name: "start", label: "Start date", placeholder: "e.g. 12 January" },
    { name: "location", label: "Site location", placeholder: "e.g. Al Quoz" },
  ],
  { name: "operator", label: "I need an operator", summary: "Operator needed", type: "check" },
];

const aed = (amount) => `AED ${amount.toLocaleString("en-US")}`;

function MachineCard({ machine, onCheck }) {
  return (
    <article className="rf-card" style={{ background: "#ffffff", border: `1px solid ${color.line}`, display: "flex", flexDirection: "column", minWidth: 0 }}>
      <div className="rf-zoom">
        <img src={machine.image} alt={machine.name} loading="lazy" style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", objectPosition: machine.position, display: "block" }} />
      </div>
      <div style={{ padding: "20px 22px 22px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        <div style={type.tag}>{machine.category}</div>
        <h3 className="rf-digits" style={{ fontSize: 26, lineHeight: 1.12 }}>
          {machine.categoryPage ? <a href={machine.categoryPage} style={{ color: "inherit" }}>{machine.name}</a> : machine.name}
        </h3>
        {machine.spec && <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: color.textMuted }}>{machine.spec}</p>}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 12,
            marginTop: "auto",
            paddingTop: 14,
            borderTop: `1px solid ${color.line}`,
          }}
        >
          <span style={{ fontSize: 13, color: color.textMuted }}>
            {machine.dayRate ? <>From <strong style={{ color: color.ink }}>{aed(machine.dayRate)}</strong> / day</> : "Rate on request"}
          </span>
          <a href="#contact" aria-label={`Check availability: ${machine.name}`} onClick={() => onCheck(machine.name)} style={type.label}>Check →</a>
        </div>
      </div>
    </article>
  );
}

function Fleet({ onCheck }) {
  const [category, setCategory] = useState("All");
  const shown = category === "All" ? fleet : fleet.filter((machine) => machine.category === category);
  return (
    <Section id="fleet">
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px 48px" }}>
        <div style={{ flex: "1 1 480px", maxWidth: 860, minWidth: 0 }}>
          <div style={{ ...type.eyebrow, color: color.green }}>The fleet</div>
          <h2 style={{ ...type.h2Large, marginTop: 16 }}>Every machine listed <em>is one we own.</em></h2>
        </div>
        <div aria-live="polite" style={{ fontSize: 14, color: color.textMuted }}>
          Showing <strong style={{ color: color.ink }}>{shown.length}</strong> {shown.length === 1 ? "machine" : "machines"}
        </div>
      </div>
      <FilterChips categories={CATEGORIES} items={fleet} active={category} onChange={setCategory} style={{ marginTop: 36 }} />
      <div className="rf-fleet">
        {shown.map((machine) => (
          <MachineCard key={machine.name} machine={machine} onCheck={onCheck} />
        ))}
      </div>
    </Section>
  );
}

const LOADER = fleet.find((machine) => machine.video);

function AtWork({ onCheck }) {
  return (
    <section id="volvo" className="rf rf-dark" style={{ background: color.dark, color: "#ffffff", padding: "112px 5%", scrollMarginTop: 104 }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "48px 72px", alignItems: "center" }}>
        <div style={{ flex: "1.4 1 440px", minWidth: 0 }}>
          <SiteVideo {...LOADER.video} label={`${LOADER.name} moving sand on site`} ratio="16 / 10" />
        </div>
        <div style={{ flex: "1 1 320px", minWidth: 0 }}>
          <div style={type.heroEyebrow}>At work</div>
          <h2 className="rf-digits" style={{ ...type.h2, color: "#ffffff", marginTop: 16 }}>The Volvo L110F. <em>One of our own.</em></h2>
          <p style={{ margin: "20px 0 0", fontSize: 17, lineHeight: 1.6, color: color.heroLead }}>
            Our wheel loader digging and carrying sand. Hire it by the day, week or month, with our operator or yours.
          </p>
          <a className="rf-btn-light rf-btn-light-small" href="#contact" onClick={() => onCheck(LOADER.name)} style={{ marginTop: 28 }}>
            Check availability
          </a>
        </div>
      </div>
    </section>
  );
}

const HIRE_TYPES = [
  {
    tag: "Wet hire",
    title: "Machine and operator",
    text: "Our own operators, who run these machines on our sites every day.",
    points: ["Available on every machine", "Operator, fuel and maintenance handled by us", "Best for villa owners and one-off jobs"],
    dark: true,
  },
  {
    tag: "Dry hire",
    title: "Machine only",
    text: "For contractors who have their own licensed operators.",
    points: ["Delivered and collected by us", "Maintained in-house before every hire", "Best for contractors on longer terms"],
  },
];

function HireTypes() {
  return (
    <Section padding="112px 5%">
      <SectionHead eyebrow="Two ways to hire" title={<>With our operator, <em>or with yours.</em></>} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 48 }}>
        {HIRE_TYPES.map(({ tag, title, text, points, dark }) => (
          <article
            key={tag}
            className={dark ? "rf-dark" : undefined}
            style={{
              flex: "1 1 420px",
              minWidth: 0,
              boxSizing: "border-box",
              padding: "44px 44px 46px",
              background: dark ? color.green : "#ffffff",
              color: dark ? "#ffffff" : undefined,
              border: dark ? undefined : `1px solid ${color.lineStrong}`,
            }}
          >
            <div style={{ ...type.tag, color: dark ? color.mint : color.green }}>{tag}</div>
            <h3 style={{ fontSize: 38, marginTop: 10, color: dark ? "#ffffff" : undefined }}>{title}</h3>
            <p style={{ ...type.body, margin: "14px 0 20px", color: dark ? color.bandLabel : color.textMuted }}>{text}</p>
            <DashList items={points} style={dark ? { color: "#ffffff" } : undefined} dashColor={dark ? color.mint : undefined} />
          </article>
        ))}
      </div>
    </Section>
  );
}

// Appears once at least one machine in fleet.js has rates
function RateCard() {
  const rated = fleet.filter((machine) => machine.rates);
  if (rated.length === 0) return null;
  const cell = { color: color.green, fontWeight: 700, whiteSpace: "nowrap" };
  return (
    <Section id="rates" background={color.soft} padding="104px 5% 112px">
      <SectionHead
        eyebrow="Rate card"
        title={<>Published rates. <em>No ringing around for a price.</em></>}
        link={rateCardPdf ? { label: "Download rate card (PDF) ↓", href: rateCardPdf } : undefined}
      />
      <div style={{ overflowX: "auto", marginTop: 44 }}>
        <table className="rf-table" style={{ minWidth: 760 }}>
          <thead>
            <tr>
              {["Equipment", "Daily", "Weekly", "Monthly", "Operator, per day"].map((heading) => (
                <th key={heading} scope="col">{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rated.map(({ name, rates }) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                {["daily", "weekly", "monthly", "operator"].map((period) => (
                  <td key={period} style={cell}>{rates[period] ? aed(rates[period]) : "On request"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ margin: "18px 0 0", fontSize: 14, lineHeight: 1.6, color: color.textMuted, maxWidth: 760 }}>
        Rates include delivery and collection within Dubai. Long-term discounts apply to monthly hire.
      </p>
    </Section>
  );
}

export default function RentalsPage() {
  const [prefill, setPrefill] = useState();
  const meta = usePageMeta({
    title: "Construction Equipment Rental in Dubai | Al Hadeeqa Contracting",
    description: DESCRIPTION,
    canonical: URL,
    ogImage: "https://alhadeeqacontracting.com/assets/images/heroes/equipment-rental.jpg",
    schemas: [
      serviceSchema({
        serviceType: "Construction Equipment Rental",
        name: "Equipment Rental in Dubai",
        description: DESCRIPTION,
        serviceUrl: URL,
        catalog: fleet.map((machine) => machine.name),
      }),
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Equipment Rental", url: URL },
      ]),
      faqSchema(answeredFaqs(rentalFAQs)),
    ],
  });

  return (
    <>
      {meta}
      <ServiceHero
        title="Equipment Rental in Dubai"
        subtitle="From our own yard"
        description="Loaders, trucks, pumps and plant that we own, maintain and use on our own sites. Hired by the day, week or month, with or without an operator."
        tags={["Day, Week or Month", "With or Without Operator", "Delivered to Site"]}
        image="/assets/images/heroes/equipment-rental.jpg"
        alt="Tracked excavator working on a site, seen from above"
        position="50% 55%"
        primary={{ label: "Check availability", href: "#contact" }}
        secondary={{ label: "See the fleet ↓", href: "#fleet" }}
      />
      <FactStrip cells={FACTS} />
      <Fleet onCheck={(equipment) => setPrefill({ equipment })} />
      <AtWork onCheck={(equipment) => setPrefill({ equipment })} />
      <Section background={color.soft} padding="104px 5% 96px">
        <SectionHead eyebrow="How hiring works" title={<>Four steps, <em>usually done in a day.</em></>} />
        <StepsRow steps={STEPS} />
      </Section>
      <HireTypes />
      <RateCard />
      <PhotoBandSide
        image="/assets/images/services/dewatering.png"
        alt="Dewatering pumps running beside an excavation"
        eyebrow="Need more than a machine?"
        title={<>We can run the whole dig. <em>Same fleet, our crew.</em></>}
        text="Excavation, dewatering and shoring as one package in Sharjah and Ajman."
        link={{ label: "Dewatering & shoring →", href: "/services/dewatering-shoring" }}
      />
      <FaqSection title="Asked before most hires." faqs={rentalFAQs} />
      <RelatedServices serviceId="equipment-rentals" phrase="equipment hire" />
      <ContactBlock
        service="Equipment rental"
        title={<>Tell us the machine and the dates. <em>We confirm the same day.</em></>}
        formTitle="Check availability"
        fields={FORM_FIELDS}
        prefill={prefill}
      />
    </>
  );
}
