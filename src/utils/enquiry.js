import { buildWhatsAppUrl } from "../constants/contact";

// Builds the WhatsApp message for every enquiry form. `lines` is a list of
// [label, value] pairs; empty values are left out.
export function buildEnquiry(service, lines) {
  const details = lines
    .map(([label, value]) => [label, Array.isArray(value) ? value.join(", ") : String(value ?? "").trim()])
    .filter(([, value]) => value)
    .map(([label, value]) => `*${label}:* ${value}`);

  return [
    "Hi Al Hadeeqa Contracting,",
    `I'd like to enquire about: *${service || "your services"}*`,
    details.join("\n"),
    "Please get in touch. Thank you.",
  ]
    .filter(Boolean)
    .join("\n\n");
}

// Forms open WhatsApp from script, which the click handler in index.js cannot
// see, so the event is sent here.
export function sendEnquiry(text) {
  window.gtag?.("event", "whatsapp_click", { event_category: "contact", event_label: window.location.pathname });
  window.open(buildWhatsAppUrl(text), "_blank");
}
