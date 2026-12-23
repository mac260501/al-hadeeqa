const DOORS = "/assets/images/doors";

// Path of the full catalogue, e.g. "/assets/docs/doors-catalogue.pdf". Empty hides the link.
export const doorCataloguePdf = "";

export const doorCollections = [
  { title: "Flat Panel", code: "PTM series", image: `${DOORS}/collection-flat-panel.jpg`, text: "Clean, flush faces with a matching top panel." },
  { title: "Metal Strip", code: "GT series", image: `${DOORS}/collection-metal-strip.jpg`, text: "Flat doors with fine inlaid metal lines." },
  { title: "Splice & Inlay", code: "GT series", image: `${DOORS}/collection-splice-inlay.jpg`, text: "Geometric patterns in contrasting finishes." },
  { title: "Panelled", code: "PZ series", image: `${DOORS}/collection-panelled.jpg`, text: "Assembled stile-and-rail designs." },
  { title: "Glazed", code: "PZL series", image: `${DOORS}/collection-glazed.jpg`, text: "Frosted and reeded glass for kitchens and bathrooms." },
  { title: "Milled", code: "XP series", image: `${DOORS}/collection-milled.jpg`, text: "Routed grooves and classic panel profiles." },
  { title: "Invisible", code: "YX series", image: `${DOORS}/collection-invisible.jpg`, text: "Frameless doors that sit flush with the wall." },
  { title: "Sliding", code: "Three systems", image: `${DOORS}/collection-sliding.jpg`, text: "Wall-mounted, pocket and between-wall." },
];

export const doorOptions = [
  { title: "14 standard finishes", image: `${DOORS}/finishes.jpg`, alt: "Fourteen door finish swatches", text: "Oak, walnut and ash tones through to greys, charcoal and white." },
  { title: "Special shapes", image: `${DOORS}/special-shapes.jpg`, alt: "Arched, double and glazed door shapes", text: "Arched tops, fanlights, double mother-and-son doors and glazed patio pairs." },
  { title: "Handles & locks", image: `${DOORS}/handles.jpg`, alt: "Range of door handles", text: "Choose the hardware with the door, from brushed nickel to matt black and gold." },
];
