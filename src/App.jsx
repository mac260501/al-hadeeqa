import { useEffect, useState } from "react";
import Contact from "./components/Contact";
import ContactModal from "./components/ContactModal";
import FloatingWa from "./components/FloatingWa";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";
import StaticPageRedirect from "./components/StaticPageRedirect";
import { useScrollToHash } from "./hooks/useScrollToHash";
import AboutPage from "./pages/AboutPage";
import BlogWaterproofingChecklist from "./pages/BlogWaterproofingChecklist";
import BunkerTierPage from "./pages/BunkerTierPage";
import ContactPage from "./pages/ContactPage";
import DewateringShoringPage from "./pages/DewateringShoringPage";
import EpoxyFlooringPage from "./pages/EpoxyFlooringPage";
import EquipmentFleetPage from "./pages/EquipmentFleetPage";
import FAQPage from "./pages/FAQPage";
import G1BuildingsPage from "./pages/G1BuildingsPage";
import HomePage from "./pages/HomePage";
import InteriorDoorsPage from "./pages/InteriorDoorsPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProjectsPage from "./pages/ProjectsPage";
import RentalsPage from "./pages/RentalsPage";
import ServiceLandingPage from "./pages/ServiceLandingPage";
import ServicesPage from "./pages/ServicesPage";
import VillaConstructionPage from "./pages/VillaConstructionPage";
import { getDocumentTitle, resolveRoute } from "./routes";
import CompanyProfileStrip from "./sections/CompanyProfileStrip";
import JanGroupSection from "./sections/JanGroupSection";
import { styles } from "./styles/styles";
import "./styles/App.css";

// Pages on the new design: they sit below the fixed header and leave out the
// Jan Group strip, which the footer covers.
const REFRESHED = new Set(["home", "villa-construction", "g1-buildings", "rentals", "dewatering-shoring", "epoxy-flooring", "interior-doors"]);

export default function App() {
  const route = resolveRoute(window.location.pathname);
  const [modal, setModal] = useState(null);

  useScrollToHash(route.pathname);

  useEffect(() => {
    document.title = getDocumentTitle(route);
  }, [route.type, route.type === "service" ? route.service.title : ""]);

  const openContact = (service = "") => setModal(service || "General Enquiry");
  const closeContact = () => setModal(null);

  let page = <HomePage />;
  if (route.type === "services") {
    page = <ServicesPage onContact={openContact} />;
  } else if (route.type === "villa-construction") {
    page = <VillaConstructionPage />;
  } else if (route.type === "g1-buildings") {
    page = <G1BuildingsPage />;
  } else if (route.type === "dewatering-shoring") {
    page = <DewateringShoringPage />;
  } else if (route.type === "epoxy-flooring") {
    page = <EpoxyFlooringPage />;
  } else if (route.type === "interior-doors") {
    page = <InteriorDoorsPage />;
  } else if (route.type === "service") {
    page = (
      <>
        <ServiceLandingPage service={route.service} onContact={openContact} />
        <CompanyProfileStrip />
        <Contact />
      </>
    );
  } else if (route.type === "about") {
    page = <AboutPage onContact={openContact} />;
  } else if (route.type === "projects") {
    page = <ProjectsPage onContact={openContact} />;
  } else if (route.type === "contact") {
    page = <ContactPage />;
  } else if (route.type === "bunker") {
    page = <StaticPageRedirect to="/bunker.html" />;
  } else if (route.type === "bunker-emergency-pod") {
    page = <BunkerTierPage tierId="emergency-pod" />;
  } else if (route.type === "bunker-compact-shelter") {
    page = <BunkerTierPage tierId="compact-shelter" />;
  } else if (route.type === "bunker-shelter") {
    page = <BunkerTierPage tierId="shelter" />;
  } else if (route.type === "vault") {
    page = <StaticPageRedirect to="/vault.html" />;
  } else if (route.type === "rentals") {
    page = <RentalsPage />;
  } else if (route.type === "rentals-category") {
    page = <EquipmentFleetPage category={route.category} />;
  } else if (route.type === "faq") {
    page = <FAQPage />;
  } else if (route.type === "blog-waterproofing-checklist") {
    page = <BlogWaterproofingChecklist onContact={openContact} />;
  } else if (route.type === "not-found") {
    page = <NotFoundPage />;
  }

  return (
    <div style={styles.root}>
      <SiteHeader onContact={() => openContact()} route={route} />
      {REFRESHED.has(route.type) ? <main className="rf-page">{page}</main> : page}
      {!REFRESHED.has(route.type) && <JanGroupSection />}
      <SiteFooter />
      <FloatingWa />
      {modal && <ContactModal service={modal} onClose={closeContact} />}
    </div>
  );
}
