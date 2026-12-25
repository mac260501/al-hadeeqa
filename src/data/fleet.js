// One entry per machine for hire. To add a machine, add one object here and one
// image. Leave a value empty until it is confirmed: the page hides it.
//   spec      key facts, e.g. "Volvo L90 · 2.5 m³ bucket"
//   dayRate   AED per day, as a number
//   rates     { daily, weekly, monthly, operator } in AED, as numbers
const IMAGES = "/assets/images";

// Path of the rate card once the PDF is added to the docs folder. Empty hides the link.
export const rateCardPdf = "";

export const fleet = [
  { name: "Wheel loader", category: "Earthmoving", image: `${IMAGES}/fleet/wheel-loader.jpg`, spec: "", dayRate: null, rates: null },
  { name: "Skid-steer loader", category: "Earthmoving", image: `${IMAGES}/fleet/skid-steer-loader.jpg`, spec: "Bobcat", dayRate: null, rates: null },
  { name: "Excavator", category: "Earthmoving", image: `${IMAGES}/rentals/excavator.jpg`, spec: "", dayRate: null, rates: null, categoryPage: "/rentals/excavators" },
  { name: "Roller compactor", category: "Earthmoving", image: `${IMAGES}/rentals/compactor.jpg`, spec: "", dayRate: null, rates: null, categoryPage: "/rentals/compactors" },
  { name: "Concrete pump truck", category: "Concrete & lifting", image: `${IMAGES}/fleet/concrete-pump-truck.jpg`, spec: "", dayRate: null, rates: null, categoryPage: "/rentals/concrete-pumps" },
  { name: "Mobile crane", category: "Concrete & lifting", image: `${IMAGES}/rentals/crane.jpg`, spec: "", dayRate: null, rates: null, categoryPage: "/rentals/cranes" },
  { name: "Tipper truck", category: "Trucks", image: `${IMAGES}/fleet/tipper-truck.jpg`, spec: "", dayRate: null, rates: null, categoryPage: "/rentals/dump-trucks" },
  { name: "Flatbed truck", category: "Trucks", image: `${IMAGES}/fleet/flatbed-truck.jpg`, spec: "", dayRate: null, rates: null },
  { name: "Tractor head", category: "Trucks", image: `${IMAGES}/fleet/tractor-head.jpg`, spec: "", dayRate: null, rates: null },
  { name: "Dewatering pump", category: "Pumps & power", image: `${IMAGES}/rentals/dewatering-pump.jpg`, spec: "", dayRate: null, rates: null, categoryPage: "/rentals/dewatering-pumps" },
  { name: "Generator", category: "Pumps & power", image: `${IMAGES}/rentals/generators.jpg`, spec: "20 to 500 kVA", dayRate: null, rates: null, categoryPage: "/rentals/generators" },
  { name: "Scaffolding", category: "Access", image: `${IMAGES}/rentals/scaffolding.jpg`, spec: "Erected and dismantled by us", dayRate: null, rates: null, categoryPage: "/rentals/scaffolding" },
];
