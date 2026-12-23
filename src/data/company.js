// photo: a portrait, e.g. "/assets/images/team/founder.jpg". Empty shows the name and title only.
export const founder = {
  name: "Engr. Muhammad Ashraf Jan",
  title: "Founder",
  photo: "",
};

export const office = {
  address: ["Office 404, PTC Building", "Al Qusais Industrial First", "Dubai, UAE"],
  // e.g. "Monday to Saturday, 8 am to 6 pm". Empty hides the row.
  hours: "",
  // The src of a Google Maps embed. Empty hides the map column.
  mapEmbedUrl: "",
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("PTC Building, Al Qusais Industrial First, Dubai"),
};

export const COMPANY_PROFILE_PDF = "/assets/docs/al-hadeeqa-company-profile.pdf";
