// fromPrice is AED per square metre, installed, as a number. The price column
// appears on the page once at least one system has one.
export const epoxySystems = [
  { name: "Epoxy coating", bestFor: "Garages, stores, light traffic", finish: "Solid colour, satin or gloss", buildUp: "Primer and two roller coats", fromPrice: null },
  { name: "Self-levelling epoxy", bestFor: "Warehouses, workshops, showrooms", finish: "Smooth, seamless, high gloss", buildUp: "Primer and a poured 2 to 3 mm layer", fromPrice: null },
  { name: "Flake system", bestFor: "Villa garages, gyms, retail", finish: "Speckled, hides dust and marks", buildUp: "Colour coat, flakes and a clear seal", fromPrice: null },
  { name: "Metallic epoxy", bestFor: "Showrooms, majlis, feature floors", finish: "Marbled, no two floors alike", buildUp: "Primer, metallic layer and a clear seal", fromPrice: null },
  { name: "Anti-slip & line marking", bestFor: "Car parks, ramps, loading bays", finish: "Textured, with bays and arrows", buildUp: "Aggregate broadcast and a topcoat", fromPrice: null },
];

export const epoxyColours = [
  { name: "Light Grey", ral: "RAL 7035", hex: "#cbd0cc" },
  { name: "Window Grey", ral: "RAL 7040", hex: "#9da3a6" },
  { name: "Anthracite", ral: "RAL 7016", hex: "#383e42" },
  { name: "Reseda Green", ral: "RAL 6011", hex: "#6c7c59" },
  { name: "Sky Blue", ral: "RAL 5015", hex: "#2874b2" },
  { name: "Light Ivory", ral: "RAL 1015", hex: "#e6d2b5" },
  { name: "Traffic Yellow", ral: "RAL 1023", hex: "#f7b500" },
  { name: "Oxide Red", ral: "RAL 3009", hex: "#6d342d" },
];

// Finished floors: { image, alt, caption }. The "Finished work" section stays
// hidden until there is a confirmed Al Hadeeqa floor to show.
export const epoxyProjects = [];
