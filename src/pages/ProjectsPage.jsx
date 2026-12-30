import { useState } from "react";
import FilterChips from "../components/FilterChips";
import { PROJECT_CATEGORIES, projects } from "../data/projects";
import { breadcrumbSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import { Section, StatBand } from "../sections/Blocks";
import ContactBlock, { DETAILS_FIELD } from "../sections/ContactBlock";
import { HeroEyebrow } from "../sections/Heroes";
import { color, container, type } from "../styles/tokens";

const HERO_PHOTOS = [
  "/assets/images/projects/proj-01.jpg",
  "/assets/images/projects/proj-07.jpg",
  "/assets/images/projects/proj-03.jpg",
  "/assets/images/projects/proj-11.jpg",
  "/assets/images/projects/proj-27.jpg",
];

const FIGURES = [
  { value: "500+", label: "Projects delivered" },
  { value: "2009", label: "Building in Dubai since" },
  { value: "3", label: "Emirates worked in" },
  { value: "50+", label: "In-house crew" },
];

const FORM_FIELDS = [
  {
    name: "plan",
    label: "What are you planning?",
    type: "select",
    isService: true,
    options: ["A villa", "An extension or remodel", "A G+1 building", "A warehouse or commercial building", "Groundworks only", "Something else"],
  },
  DETAILS_FIELD,
];

function ProjectsHero() {
  return (
    <section className="rf rf-dark" style={{ background: color.dark, color: "#ffffff", padding: "88px 5% 0" }}>
      <div style={container}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "32px 64px" }}>
          <div style={{ flex: "1 1 520px", minWidth: 0 }}>
            <HeroEyebrow>Projects</HeroEyebrow>
            <h1 style={{ fontSize: "clamp(54px, 7.6vw, 116px)", lineHeight: 0.95, fontWeight: 700, marginTop: 22, color: "#ffffff" }}>
              Proof of work. <em>Not promises.</em>
            </h1>
          </div>
          <p style={{ flex: "1 1 320px", maxWidth: 420, margin: "0 0 14px", fontSize: 18, lineHeight: 1.6, color: color.heroLead }}>
            Villas, residential developments, commercial buildings, warehouses and the groundworks underneath them, built by our
            own crew.
          </p>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 64, marginBottom: -96, position: "relative" }}>
          {HERO_PHOTOS.map((src) => (
            <div key={src} className="rf-zoom" style={{ flex: "1 1 0", minWidth: 0, boxShadow: "0 24px 56px rgba(9,17,11,0.34)" }}>
              <img
                src={src}
                alt={projects.find((project) => project.image === src).caption}
                style={{ width: "100%", aspectRatio: "3 / 4", objectFit: "cover", display: "block" }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [category, setCategory] = useState("All");
  const shown = category === "All" ? projects : projects.filter((project) => project.category === category);
  return (
    <Section padding="176px 5% 120px">
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: "24px 48px" }}>
        <div style={{ flex: "1 1 480px", maxWidth: 860, minWidth: 0 }}>
          <div style={{ ...type.eyebrow, color: color.green }}>The work</div>
          <h2 style={{ ...type.h2, marginTop: 16 }}>Filter by <em>what we built.</em></h2>
        </div>
        <div aria-live="polite" style={{ fontSize: 14, color: color.textMuted }}>
          Showing <strong style={{ color: color.ink }}>{shown.length}</strong> {shown.length === 1 ? "project" : "projects"}
        </div>
      </div>
      <FilterChips categories={PROJECT_CATEGORIES} items={projects} active={category} onChange={setCategory} style={{ marginTop: 32 }} />
      <div className="rf-masonry">
        {shown.map(({ image, caption, category: kind, width, height }) => (
          <figure key={image} className="rf-zoom" style={{ margin: "0 0 20px", position: "relative", breakInside: "avoid" }}>
            <img src={image} alt={caption} width={width} height={height} loading="lazy" style={{ width: "100%", height: "auto", display: "block" }} />
            <figcaption
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                padding: "64px 20px 16px",
                background: "linear-gradient(0deg, rgba(9,17,11,0.92) 0%, rgba(9,17,11,0.62) 55%, rgba(9,17,11,0) 100%)",
                color: "#ffffff",
              }}
            >
              <span style={{ display: "block", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", fontWeight: 700 }}>{kind}</span>
              <span style={{ display: "block", fontSize: 15, marginTop: 4 }}>{caption}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}

export default function ProjectsPage() {
  const meta = usePageMeta({
    title: "Our Projects | Al Hadeeqa Contracting",
    description:
      "Villas, residential developments, commercial buildings, warehouses and the groundworks underneath them, built by Al Hadeeqa's own crew.",
    canonical: "https://alhadeeqacontracting.com/projects",
    ogImage: "https://alhadeeqacontracting.com/assets/images/heroes/projects.jpg",
    schemas: [
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Projects", url: "https://alhadeeqacontracting.com/projects" },
      ]),
    ],
  });

  return (
    <>
      {meta}
      <ProjectsHero />
      <Gallery />
      <StatBand stats={FIGURES} />
      <ContactBlock
        title={<>Want yours on this page? <em>Start with a conversation.</em></>}
        formTitle="Tell us about your project"
        fields={FORM_FIELDS}
      />
    </>
  );
}
