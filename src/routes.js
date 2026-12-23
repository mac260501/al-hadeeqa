import equipmentCategories from "./data/equipmentCategories";
import { getServiceById } from "./data/services";

const SERVICE_PAGES = {
  "/services/construction": "villa-construction",
  "/services/g1-buildings": "g1-buildings",
  "/services/dewatering-shoring": "dewatering-shoring",
  "/services/epoxy-flooring": "epoxy-flooring",
  "/services/doors": "interior-doors",
};

function normalizePath(pathname) {
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
}

export function resolveRoute(pathname) {
  const normalizedPath = normalizePath(pathname);

  if (normalizedPath === "/") {
    return { type: "home", pathname: normalizedPath };
  }

  if (normalizedPath === "/services") {
    return { type: "services", pathname: normalizedPath };
  }

  if (normalizedPath === "/about") {
    return { type: "about", pathname: normalizedPath };
  }

  if (normalizedPath === "/projects") {
    return { type: "projects", pathname: normalizedPath };
  }

  if (normalizedPath === "/contact") {
    return { type: "contact", pathname: normalizedPath };
  }

  if (normalizedPath === "/bunker" || normalizedPath === "/bunkers") {
    return { type: "bunker", pathname: normalizedPath };
  }

  if (normalizedPath === "/bunkers/emergency-pod") {
    return { type: "bunker-emergency-pod", pathname: normalizedPath };
  }

  if (normalizedPath === "/bunkers/compact-shelter") {
    return { type: "bunker-compact-shelter", pathname: normalizedPath };
  }

  if (normalizedPath === "/bunkers/shelter") {
    return { type: "bunker-shelter", pathname: normalizedPath };
  }

  if (normalizedPath === "/vault" || normalizedPath === "/the-vault") {
    return { type: "vault", pathname: normalizedPath };
  }

  if (normalizedPath === "/faq") {
    return { type: "faq", pathname: normalizedPath };
  }

  if (normalizedPath === "/rentals") {
    return { type: "rentals", pathname: normalizedPath };
  }

  const rentalsCategoryMatch = normalizedPath.match(/^\/rentals\/([^/]+)$/);
  if (rentalsCategoryMatch) {
    const categoryId = decodeURIComponent(rentalsCategoryMatch[1]);
    const category = equipmentCategories.find((c) => c.id === categoryId);
    if (category) {
      return { type: "rentals-category", pathname: normalizedPath, category };
    }
  }

  if (normalizedPath === "/blog/dubai-floods-march-2026-villa-waterproofing-checklist") {
    return { type: "blog-waterproofing-checklist", pathname: normalizedPath };
  }

  // Services with a page of their own, matched before the generic service template
  if (SERVICE_PAGES[normalizedPath]) {
    return { type: SERVICE_PAGES[normalizedPath], pathname: normalizedPath };
  }

  const serviceMatch = normalizedPath.match(/^\/services\/([^/]+)$/);
  if (serviceMatch) {
    const serviceId = decodeURIComponent(serviceMatch[1]);
    const service = getServiceById(serviceId);

    if (service) {
      return { type: "service", pathname: normalizedPath, service };
    }
  }

  return { type: "not-found", pathname: normalizedPath };
}

export function getDocumentTitle(route) {
  if (route.type === "services") {
    return "Services | Al Hadeeqa Contracting";
  }

  if (route.type === "service") {
    return route.service.metaTitle || `${route.service.title} | Al Hadeeqa Contracting`;
  }

  if (route.type === "about") {
    return "About | Al Hadeeqa Contracting";
  }

  if (route.type === "projects") {
    return "Projects | Al Hadeeqa Contracting";
  }

  if (route.type === "contact") {
    return "Contact | Al Hadeeqa Contracting";
  }

  if (route.type === "bunker") {
    return "Underground Shelters Dubai | Al Hadeeqa Contracting";
  }

  if (route.type === "bunker-emergency-pod") {
    return "Emergency Pod — Precast Underground Shelter | AED 100,000 | Al Hadeeqa Contracting";
  }

  if (route.type === "bunker-compact-shelter") {
    return "Compact Shelter — Precast Underground Shelter | AED 200,000 | Al Hadeeqa Contracting";
  }

  if (route.type === "bunker-shelter") {
    return "Shelter — Poured-in-Place Underground Shelter | From AED 500,000 | Al Hadeeqa Contracting";
  }

  if (route.type === "vault") {
    return "The Vault — Underground Luxury Residence | Al Hadeeqa Contracting";
  }

  if (route.type === "rentals") {
    return "Construction Equipment Rental in Dubai | Al Hadeeqa Contracting";
  }

  if (route.type === "rentals-category") {
    return route.category.metaTitle || `${route.category.name} Rental in Dubai | Al Hadeeqa Contracting`;
  }

  if (route.type === "faq") {
    return "Frequently Asked Questions | Al Hadeeqa Contracting";
  }

  if (route.type === "blog-waterproofing-checklist") {
    return "Dubai's March 2026 Floods: What Villa Owners Should Inspect Right Now | Al Hadeeqa Contracting";
  }

  if (route.type === "not-found") {
    return "Page Not Found | Al Hadeeqa Contracting";
  }

  if (route.type === "villa-construction") {
    return "Villa Construction in Dubai, Foundation to Handover | Al Hadeeqa Contracting";
  }

  if (route.type === "g1-buildings") {
    return "G+1 Buildings in Dubai | Al Hadeeqa Contracting";
  }

  if (route.type === "dewatering-shoring") {
    return "Dewatering & Shoring in Sharjah and Ajman | Al Hadeeqa Contracting";
  }

  if (route.type === "epoxy-flooring") {
    return "Epoxy Flooring in Dubai | Al Hadeeqa Contracting";
  }

  if (route.type === "interior-doors") {
    return "WPC Interior Doors, Supplied and Fitted | Al Hadeeqa Contracting";
  }

  return "Villa Construction in Dubai, Built by One Team | Al Hadeeqa Contracting";
}
