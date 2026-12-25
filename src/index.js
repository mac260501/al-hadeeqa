import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";

document.addEventListener("click", (e) => {
  const anchor = e.target.closest("a");
  if (!anchor) return;
  const href = anchor.href || "";
  if (/wa\.me|whatsapp/i.test(href)) {
    window.gtag?.("event", "whatsapp_click", { event_category: "contact", event_label: window.location.pathname });
  } else if (href.includes("tel:")) {
    window.gtag?.("event", "phone_click", { event_category: "contact", event_label: "phone" });
  }
});

const rootElement = document.getElementById("root");
const app = (
  <React.StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </React.StrictMode>
);

// react-snap prerenders in an old Chromium that drops CSS it does not know
// (clamp, aspect-ratio, inset) from inline styles. So during prerendering the app
// runs off-page, which fills in the head tags, and the page itself gets React's own
// HTML with every style intact. Browsers can then hydrate it without a mismatch.
async function prerender() {
  createRoot(document.createElement("div")).render(app);
  const { renderToString } = await import("react-dom/server");
  rootElement.innerHTML = renderToString(app);
  // the chunk loaded above is only needed here, so keep its tag out of the saved page
  document.querySelectorAll("head script[src*='.chunk.js']").forEach((script) => script.remove());
}

if (navigator.userAgent === "ReactSnap") {
  prerender();
} else if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
