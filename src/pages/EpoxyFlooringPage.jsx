import { useState } from "react";
import { epoxyColours, epoxyProjects, epoxySystems } from "../data/epoxy";
import { epoxyFAQs } from "../data/faqs";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../data/schemas";
import { ReactComponent as EpoxyLayers } from "../diagrams/epoxy-layers.svg";
import { usePageMeta } from "../hooks/usePageMeta";
import { answeredFaqs, FaqSection, FactStrip, Section, SectionHead, StepsRow } from "../sections/Blocks";
import ContactBlock from "../sections/ContactBlock";
import RelatedServices from "../sections/RelatedServices";
import ServiceHero from "../sections/ServiceHero";
import { color, container, font, type } from "../styles/tokens";

const IMAGES = "/assets/images";
const URL = "https://alhadeeqacontracting.com/services/epoxy-flooring";
const DESCRIPTION =
  "Epoxy floors in Dubai for garages, warehouses, showrooms and car parks, laid by the people who pour the slabs. Every floor is tested, ground and primed first.";

const POINTS = [
  { title: "Concrete is our trade", text: "An epoxy floor is only as good as the slab it is bonded to. We test moisture, hardness and cracks before anything is opened." },
  { title: "Preparation is never skipped", text: "Every floor is mechanically ground. Peeling, bubbling and hot-tyre lift almost always trace back to a slab that was not." },
  { title: "One crew, start to finish", text: "If the slab needs repair, levelling or a new screed, the same team does it. No waiting on another contractor." },
];

const PLACES = [
  ["Villa garages", "Hot tyres, oil drips and a floor you can mop clean."],
  ["Warehouses & workshops", "Forklift traffic, pallet impact and a dust-free slab."],
  ["Showrooms & retail", "High-gloss and metallic finishes that set off the product."],
  ["Car parks", "Bay lines, numbering, arrows and anti-slip ramps."],
  ["Commercial kitchens", "Seamless, hygienic and easy to wash down."],
  ["Basements & plant rooms", "Sealed against moisture, dust and spills."],
];

// Top to bottom, matching the drawing
const LAYERS = [
  [4, "Topcoat", "Seals the colour and sets the gloss and grip."],
  [3, "Body coat", "The epoxy layer that takes the wear. Rolled on, or poured 2 to 3 mm thick."],
  [2, "Primer", "Soaks into the ground concrete and bonds the floor to it."],
  [1, "Prepared slab", "Tested, diamond-ground and repaired before anything is opened."],
];

const STEPS = [
  { title: "Inspect & test", text: "Moisture, surface hardness, cracks and old coatings are checked on site." },
  { title: "Grind", text: "Diamond grinding opens the concrete so the primer can soak in and grip." },
  { title: "Repair & prime", text: "Cracks and joints are filled, then the primer goes down." },
  { title: "Lay the system", text: "The body coat is rolled or poured, with flakes or aggregate if specified." },
  { title: "Seal & cure", text: "A topcoat sets the gloss and grip. The floor is then left to harden." },
];

const FORM_FIELDS = [
  [
    {
      name: "space",
      label: "Type of space",
      type: "select",
      options: ["Villa garage", "Warehouse or workshop", "Showroom or retail", "Car park", "Commercial kitchen", "Other"],
    },
    { name: "area", label: "Approx. area (sqm)", placeholder: "e.g. 60" },
  ],
  {
    name: "slab",
    label: "Is the slab new or existing?",
    summary: "Slab",
    type: "select",
    options: ["Existing, bare concrete", "Existing, tiled or painted", "New slab, not yet poured"],
  },
];

function Places() {
  return (
    <section className="rf" style={{ padding: "112px 5% 104px" }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "48px 64px", alignItems: "flex-start" }}>
        <div style={{ flex: "1.3 1 520px", minWidth: 0 }}>
          <div style={{ ...type.eyebrow, color: color.green }}>Where it goes</div>
          <h2 style={{ ...type.h2, marginTop: 16 }}>Six kinds of floor <em>we coat.</em></h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0 32px", marginTop: 36 }}>
            {PLACES.map(([title, text], i) => (
              <div key={title} style={{ flex: "1 1 240px", minWidth: 0, borderTop: `1px solid ${color.line}`, padding: "22px 0 24px" }}>
                <div style={{ fontFamily: font.heading, fontSize: 18, fontWeight: 700, color: color.green }}>0{i + 1}</div>
                <h3 style={{ fontSize: 25, marginTop: 6 }}>{title}</h3>
                <p style={{ ...type.body, fontSize: 15, margin: "8px 0 0" }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
        <figure style={{ flex: "1 1 400px", minWidth: 0, margin: 0 }}>
          <div className="rf-zoom">
            <img
              src={`${IMAGES}/projects/proj-11.jpg`}
              alt="Warehouse interior with a bare concrete slab"
              loading="lazy"
              style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", display: "block" }}
            />
          </div>
          <figcaption style={{ fontSize: 13, color: color.textMuted, paddingTop: 12, lineHeight: 1.5 }}>
            Warehouse fit-out in Jebel Ali, built by Al Hadeeqa. A bare slab like this is where an epoxy floor starts.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function Systems() {
  const priced = epoxySystems.some((system) => system.fromPrice);
  const columns = ["System", "Best for", "Finish", "Build-up", ...(priced ? ["From, per sqm"] : [])];
  const cell = { padding: 20, verticalAlign: "top", color: color.text2 };
  return (
    <Section id="systems" background={color.soft} padding="96px 5% 104px">
      <SectionHead eyebrow="The systems" title={<>Five ways to finish a floor. <em>We recommend one after seeing the slab.</em></>} />
      <div style={{ overflowX: "auto", marginTop: 44 }} tabIndex={0} role="region" aria-label="Epoxy systems compared">
        <table className="rf-table" style={{ minWidth: 820 }}>
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column} scope="col">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {epoxySystems.map((system) => (
              <tr key={system.name}>
                <th scope="row" style={{ padding: 20, verticalAlign: "top" }}>{system.name}</th>
                <td style={cell}>{system.bestFor}</td>
                <td style={cell}>{system.finish}</td>
                <td style={cell}>{system.buildUp}</td>
                {priced && (
                  <td style={{ ...cell, color: color.green, fontWeight: 700, whiteSpace: "nowrap" }}>
                    {system.fromPrice ? `AED ${system.fromPrice}` : "On request"}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {priced && (
        <p style={{ margin: "18px 0 0", fontSize: 14, lineHeight: 1.6, color: color.textMuted, maxWidth: 760 }}>
          Prices are per square metre, installed, including surface preparation. The final figure depends on the condition of the
          slab, which is why we inspect before quoting.
        </p>
      )}
    </Section>
  );
}

function Layers() {
  return (
    <section
      className="rf rf-dark"
      style={{
        background: `radial-gradient(58% 72% at 70% 50%, rgba(46,139,75,0.22), rgba(15,26,18,0) 72%), ${color.dark}`,
        color: color.onDark,
        padding: "104px 5%",
      }}
    >
      <div className="dg" style={{ ...container, display: "flex", flexWrap: "wrap", alignItems: "center", gap: "40px 72px" }}>
        <div style={{ flex: "1 1 400px", minWidth: 0 }}>
          <div style={{ ...type.eyebrow, color: color.mint }}>What goes onto your slab</div>
          <h2 style={{ ...type.h2, marginTop: 16, color: "#ffffff" }}>Four layers. <em>Each one has a job.</em></h2>
          <p style={{ ...type.body, margin: "20px 0 0", color: color.onDarkMuted, maxWidth: 470 }}>
            A coating is a system, not a tin of paint. Leave a layer out and the floor fails from underneath, usually within the
            first summer.
          </p>
          <div style={{ marginTop: 36, borderBottom: `1px solid ${color.lineDark}` }}>
            {LAYERS.map(([number, title, text]) => (
              <div key={title} className={`li k${number}`} style={{ display: "flex", alignItems: "baseline", gap: 20, padding: "18px 14px 19px", borderTop: `1px solid ${color.lineDark}` }}>
                <div style={{ fontFamily: font.heading, fontSize: 28, fontWeight: 700, color: color.mint, flex: "none" }}>0{number}</div>
                <div>
                  <div style={{ fontFamily: font.heading, fontSize: 25, fontWeight: 700, color: "#ffffff", lineHeight: 1.1 }}>{title}</div>
                  <div style={{ fontSize: 14.5, lineHeight: 1.5, color: color.onDarkMuted, marginTop: 5 }}>{text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ flex: "1.3 1 480px", minWidth: 0, maxWidth: 700 }}>
          <EpoxyLayers />
        </div>
      </div>
    </section>
  );
}

function ColourPicker() {
  const [chosen, setChosen] = useState(epoxyColours[0]);
  return (
    <section className="rf rf-dark" style={{ background: color.dark, color: color.onDark, padding: "104px 5% 112px" }}>
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "48px 72px", alignItems: "center" }}>
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          <div style={{ ...type.eyebrow, color: color.mint }}>Colours & finishes</div>
          <h2 style={{ ...type.h2, marginTop: 16, color: "#ffffff" }}>Pick a colour. <em>Any RAL shade can be mixed.</em></h2>
          <p style={{ ...type.body, margin: "18px 0 0", color: color.onDarkMuted, maxWidth: 480 }}>
            These eight cover most garages, warehouses and car parks. Tap one to preview it.
          </p>
          <div role="group" aria-label="Floor colours" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 }}>
            {epoxyColours.map((option) => (
              <button
                key={option.name}
                type="button"
                className="rf-swatch"
                aria-label={option.name}
                aria-pressed={option === chosen}
                onClick={() => setChosen(option)}
                style={{ background: option.hex }}
              />
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 34 }}>
            {["Gloss", "Satin", "Anti-slip", "Flake", "Metallic"].map((finish) => (
              <span
                key={finish}
                style={{ border: `1px solid ${color.outlineDark}`, padding: "10px 14px", fontSize: 12, letterSpacing: "0.14em", textTransform: "uppercase", color: color.onDark }}
              >
                {finish}
              </span>
            ))}
          </div>
        </div>
        <div style={{ flex: "1 1 420px", minWidth: 0 }}>
          <div
            style={{
              position: "relative",
              width: "100%",
              aspectRatio: "4 / 3",
              backgroundColor: chosen.hex,
              backgroundImage: "linear-gradient(115deg, rgba(255,255,255,0) 38%, rgba(255,255,255,0.28) 47%, rgba(255,255,255,0) 58%)",
              overflow: "hidden",
              transition: "background-color 0.3s",
            }}
          >
            <div aria-live="polite" style={{ position: "absolute", left: 20, bottom: 20, background: "#ffffff", color: color.ink, padding: "12px 16px" }}>
              <div style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: color.textMuted }}>{chosen.ral}</div>
              <div style={{ fontFamily: font.heading, fontSize: 24, fontWeight: 700, marginTop: 2 }}>{chosen.name}</div>
            </div>
          </div>
          <div style={{ fontSize: 12, color: "#9fb0a2", marginTop: 12 }}>Screen colours are approximate. We bring physical samples to site.</div>
        </div>
      </div>
    </section>
  );
}

function FinishedWork() {
  if (epoxyProjects.length === 0) return null;
  return (
    <Section padding="104px 5%">
      <SectionHead eyebrow="Our floors" title="Finished work." />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 24, marginTop: 48 }}>
        {epoxyProjects.map((project) => (
          <figure key={project.image} style={{ flex: "1 1 280px", minWidth: 0, margin: 0 }}>
            <div className="rf-zoom">
              <img src={project.image} alt={project.alt} loading="lazy" style={{ width: "100%", aspectRatio: "3 / 2", objectFit: "cover", display: "block" }} />
            </div>
            <figcaption style={{ fontSize: 14, color: color.text2, paddingTop: 12 }}>{project.caption}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

export default function EpoxyFlooringPage() {
  const meta = usePageMeta({
    title: "Epoxy Flooring in Dubai | Al Hadeeqa Contracting",
    description: DESCRIPTION,
    canonical: URL,
    ogImage: `https://alhadeeqacontracting.com${IMAGES}/projects/proj-11.jpg`,
    schemas: [
      serviceSchema({
        serviceType: "Epoxy Flooring",
        name: "Epoxy Flooring in Dubai",
        description: DESCRIPTION,
        serviceUrl: URL,
        catalog: epoxySystems.map((system) => system.name),
      }),
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Services", url: "https://alhadeeqacontracting.com/services" },
        { name: "Epoxy Flooring", url: URL },
      ]),
      faqSchema(answeredFaqs(epoxyFAQs)),
    ],
  });

  return (
    <>
      {meta}
      <ServiceHero
        title="Epoxy Flooring in Dubai"
        subtitle="Laid by the people who pour the slabs"
        description="Garages, warehouses, showrooms and car parks. We have built concrete floors in the UAE for decades, so we know what the coating on top needs in order to stay down."
        tags={["Garages", "Warehouses", "Showrooms", "Car Parks"]}
        image={`${IMAGES}/epoxy/STOCK-hero-warehouse-floor.jpg`}
        alt="High-gloss coated warehouse floor reflecting the ceiling lights"
        primary={{ label: "Get a flooring quote", href: "#contact" }}
        secondary={{ label: "Compare the systems ↓", href: "#systems" }}
      />
      <FactStrip large cells={POINTS} />
      <Places />
      <Systems />
      <Layers />
      <Section background={color.soft} padding="104px 5% 96px">
        <SectionHead
          eyebrow="How we lay it"
          title={<>Most of the work happens <em>before any epoxy is opened.</em></>}
          aside="Most failed epoxy floors were coated over concrete that was never tested or ground. These five steps are the same on a single garage and a full warehouse."
        />
        <div className="rf-zoom" style={{ marginTop: 48 }}>
          <img
            src={`${IMAGES}/epoxy/STOCK-process-rolling.jpg`}
            alt="Two installers rolling a light grey coating across a ground concrete slab"
            loading="lazy"
            style={{ width: "100%", aspectRatio: "21 / 9", objectFit: "cover", objectPosition: "50% 62%", display: "block" }}
          />
        </div>
        <StepsRow steps={STEPS} />
      </Section>
      <ColourPicker />
      <FinishedWork />
      <FaqSection title="What people ask before coating a floor." faqs={epoxyFAQs} />
      <RelatedServices serviceId="epoxy-flooring" phrase="epoxy flooring" />
      <ContactBlock
        service="Epoxy flooring"
        title={<>Send us the size. <em>We will come and look at the slab.</em></>}
        formTitle="Get a flooring quote"
        fields={FORM_FIELDS}
      />
    </>
  );
}
