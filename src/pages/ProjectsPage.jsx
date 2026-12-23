import Contact from "../components/Contact";
import { breadcrumbSchema, organizationSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";
import CompanyProfileStrip from "../sections/CompanyProfileStrip";
import Projects from "../sections/Projects";
import ProjectsPageHero from "../sections/ProjectsPageHero";

export default function ProjectsPage({ onContact }) {
  const meta = usePageMeta({
    title: "Projects | Al Hadeeqa Contracting — Dubai Construction Portfolio",
    description:
      "Browse Al Hadeeqa Contracting's portfolio of 500+ completed projects across Dubai and the UAE — pergolas, carports, underground shelters, dewatering, and bespoke construction.",
    canonical: "https://alhadeeqacontracting.com/projects",
    ogImage: "https://alhadeeqacontracting.com/assets/images/heroes/projects.jpg",
    schemas: [
      organizationSchema,
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Projects", url: "https://alhadeeqacontracting.com/projects" },
      ]),
    ],
  });
  return (
    <>
      {meta}
      <ProjectsPageHero onContact={onContact} />
      <Projects />
      <CompanyProfileStrip />
      <Contact />
    </>
  );
}
