import Contact from "../components/Contact";
import { breadcrumbSchema, organizationSchema } from "../data/schemas";
import { usePageMeta } from "../hooks/usePageMeta";

export default function ContactPage() {
  const meta = usePageMeta({
    title: "Contact Al Hadeeqa Contracting | Get a Free Quote in Dubai",
    description:
      "Contact Al Hadeeqa Contracting Co. L.L.C for a free site assessment and quote. Call or WhatsApp +971 54 554 6341. Serving Dubai and all UAE emirates.",
    canonical: "https://alhadeeqacontracting.com/contact",
    ogImage: "https://alhadeeqacontracting.com/assets/images/heroes/services.jpg",
    schemas: [
      organizationSchema,
      breadcrumbSchema([
        { name: "Home", url: "https://alhadeeqacontracting.com" },
        { name: "Contact", url: "https://alhadeeqacontracting.com/contact" },
      ]),
    ],
  });
  return (
    <>
      {meta}
      <Contact pageOffset />
    </>
  );
}
