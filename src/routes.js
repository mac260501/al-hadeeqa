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
