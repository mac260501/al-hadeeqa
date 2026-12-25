// Villa add-ons. Without an image the card shows text only.
// second is an optional extra photo, shown on the villa page only.
// text is the home page line; detail, points and decideBefore are for the villa page.
export const addons = [
  {
    title: "Safe Rooms",
    image: "/assets/images/addons/safe-room-door.jpg",
    alt: "Open steel security door leading into a finished safe room",
    position: "60% 50%",
    second: { image: "/assets/images/addons/safe-room-concrete.jpg", alt: "Bare concrete safe room before finishing" },
    text: "A reinforced concrete basement room the family uses every day, as a cinema, gym or store, that doubles as shelter in an emergency.",
    detail: "A reinforced concrete room in the basement that the family uses every day and can shelter in during an emergency.",
    points: [
      "Walls, floor and ceiling poured with the basement structure",
      "Finished as a cinema, gym, majlis or store room",
      "Reinforced door, ventilation and backup power designed in",
    ],
    decideBefore: "Foundation design",
  },
  {
    title: "Car Lifts",
    image: "/assets/images/addons/car-lift.jpg",
    alt: "Car on a platform lift at the end of a paved driveway",
    position: "65% 60%",
    second: { image: "/assets/images/addons/car-turntable.jpg", alt: "Car on a turntable in an underground garage" },
    text: "Bring cars down to a basement garage, or turn them in a tight driveway. Custom lifts and turntables from a specialist European maker.",
    detail: "Take cars down to a basement garage without giving up half the plot to a ramp.",
    points: [
      "Platform lifts between basement and ground level",
      "Turntables for tight driveways and showpiece garages",
      "Lift pit, power and drainage built into the structure",
    ],
    decideBefore: "Basement design",
  },
  {
    title: "Pergolas",
    image: "/assets/images/glass-aluminium/pergola-louvred-white-kitchen.jpeg",
    alt: "Louvred aluminium pergola with outdoor kitchen",
    text: "Designed with the villa, so the footings, power and drainage are built in from the start instead of cut in later.",
    detail: "Shade designed with the villa instead of bolted on a year later.",
    points: ["Aluminium and louvred designs", "Footings cast with the external slab", "Power for lighting and fans run before paving"],
    decideBefore: "External works",
  },
  {
    title: "Swimming Pools",
    image: "/assets/images/addons/swimming-pool.jpg",
    alt: "Swimming pool beside a villa",
    text: "Excavated, shored and waterproofed by the same crew that is building the house.",
    detail: "Dug, shored and waterproofed by the same crew that is building the house.",
    points: [
      "Excavation and shoring with our own plant",
      "Reinforced concrete shell and waterproofing",
      "Plant room and pipework planned with the villa MEP",
    ],
    decideBefore: "Groundworks",
  },
];
