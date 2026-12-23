import { buildWhatsAppUrl } from "../constants/contact";
import { WaIcon } from "../components/icons";
import { breadcrumbSchema, faqSchema, serviceSchema } from "../data/schemas";
import { getServiceById } from "../data/services";
import { SERVICE_FAQS, SERVICE_SCHEMAS } from "../data/serviceSeo";
import { usePageMeta } from "../hooks/usePageMeta";
import ServiceFAQItem from "../sections/ServiceFAQItem";
import ServicePreviewCard from "../sections/ServicePreviewCard";
import { styles } from "../styles/styles";

export default function ServiceLandingPage({ service, onContact }) {
  const BASE_URL = "https://alhadeeqacontracting.com";
  const serviceUrl = `${BASE_URL}/services/${service.id}`;
  const serviceFAQs = SERVICE_FAQS[service.id] || [];
  const serviceSchemaObj = SERVICE_SCHEMAS[service.id] || serviceSchema({
    serviceType: service.title,
    name: `${service.title} in Dubai | Al Hadeeqa Contracting`,
    description: service.heroDescription,
    serviceUrl,
  });

  const meta = usePageMeta({
    title: service.metaTitle || `${service.title} in Dubai | Al Hadeeqa Contracting — ${service.subtitle}`,
    description: service.metaDescription || `${service.heroDescription} Al Hadeeqa Contracting — established 2009, ISO 9001 certified, 50+ crew, 15+ years experience in Dubai. Free site assessment.`,
    canonical: serviceUrl,
    ogImage: service.image ? `https://alhadeeqacontracting.com${service.image}` : undefined,
    schemas: [
      serviceSchemaObj,
      ...(serviceFAQs.length > 0 ? [faqSchema(serviceFAQs)] : []),
      breadcrumbSchema([
        { name: "Home", url: BASE_URL },
        { name: "Services", url: `${BASE_URL}/services` },
        { name: service.title, url: serviceUrl },
      ]),
    ],
  });

  const relatedServices = service.relatedIds
    .map((serviceId) => getServiceById(serviceId))
    .filter(Boolean);

  return (
    <>
      {meta}
      <section style={styles.serviceHero} className="service-detail-hero">
        <div style={styles.serviceHeroInner} className="service-detail-hero-inner">
          <div style={styles.serviceHeroCopy}>
            <a href="/services" style={styles.backToOverview}>← Back to Services</a>
            <div style={styles.sectionEyebrow}>Al Hadeeqa Contracting</div>
            <div style={{ ...styles.greenRule, marginLeft: 0 }} />
            <h1 style={styles.serviceHeroTitle} className="page-hero-title">{service.title}</h1>
            <div style={styles.serviceHeroSubtitle}>{service.subtitle}</div>
            <p style={styles.serviceHeroSub}>{service.heroDescription}</p>
            <div style={styles.serviceHeroTags}>
              {service.tags.map((tag) => (
                <span key={tag} style={styles.serviceHeroTag}>{tag}</span>
              ))}
            </div>
            <div style={styles.pageHeroActions} className="page-cta-row">
              <button style={styles.btnPrimary} onClick={() => onContact(service.title)}>
                <WaIcon /> Request Quote
              </button>
              <a href="#contact" style={styles.btnSecondary}>Talk to Our Team ↓</a>
            </div>
          </div>

          <div style={styles.serviceHeroMedia}>
            <img src={service.image} alt={service.title} style={styles.serviceHeroImage} />
          </div>
        </div>
      </section>

      {service.brochureUrl && (
        <div style={{ background: "#eef3ee", borderTop: "1px solid rgba(20,31,22,0.1)", borderBottom: "1px solid rgba(20,31,22,0.1)", padding: "36px 64px" }} className="brochure-strip">
          <div style={{ maxWidth: 1280, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "center", gap: 48, flexWrap: "wrap", textAlign: "center" }}>
            <div>
              <div style={{ fontSize: 10, letterSpacing: "0.22em", textTransform: "uppercase", color: "#5aad6e", fontWeight: 700, marginBottom: 8 }}>Product Brochure</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(20px, 2.5vw, 28px)", fontWeight: 700, color: "#141f16", lineHeight: 1.2, marginBottom: 6 }}>
                Download the Full Range Guide
              </div>
              <div style={{ fontSize: 13, color: "#6b876f" }}>Specifications, project examples &amp; pricing — PDF</div>
            </div>
            <button
              onClick={() => { const a = document.createElement("a"); a.href = service.brochureUrl; a.download = ""; a.click(); }}
              style={{ background: "#1a4a26", color: "#fff", padding: "14px 32px", border: "none", fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "inline-flex", alignItems: "center", gap: 10, whiteSpace: "nowrap", flexShrink: 0, cursor: "pointer" }}
            >
              ↓ Download Brochure (PDF)
            </button>
          </div>
        </div>
      )}

      {service.urgencyBanner && (
        <div className="urgency-banner" style={{ background: "#1a4a26", color: "#fff", padding: "18px 64px", display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", justifyContent: "space-between" }}>
          <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, flex: 1, minWidth: 200 }}>
            <strong style={{ color: "#5aad6e" }}>⚠ </strong>{service.urgencyBanner.text}
          </p>
          <a
            href={buildWhatsAppUrl(service.urgencyBanner.waText)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ background: "#25d366", color: "#fff", textDecoration: "none", padding: "10px 20px", fontSize: 13, fontWeight: 700, letterSpacing: "0.06em", whiteSpace: "nowrap", flexShrink: 0 }}
          >
            {service.urgencyBanner.cta} →
          </a>
        </div>
      )}

      <section style={styles.section} className="section-main">
        <div style={styles.serviceDetailGrid} className="service-detail-grid">
          <div style={styles.serviceOverviewCard}>
            <div style={styles.sectionEyebrow}>Overview</div>
            <h2 style={styles.serviceSectionTitle}>How we approach {service.title.toLowerCase()}.</h2>
            <div style={styles.serviceParagraphs}>
              {service.summary.map((paragraph) => (
                <p key={paragraph} style={styles.serviceParagraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <aside style={styles.serviceSidebar}>
            <div style={styles.serviceSidebarCard}>
              <div style={styles.serviceSidebarLabel}>Scope Snapshot</div>
              <div style={styles.serviceSidebarTitle}>{service.title}</div>
              <p style={styles.serviceSidebarText}>
                {service.sidebarNote || "Al Hadeeqa delivers this service with its own licensed, in-house team. No subcontracting — the same crew that quotes is the crew that builds."}
              </p>
            </div>
            <div style={styles.serviceSidebarCard}>
              <div style={styles.serviceSidebarLabel}>Need Pricing?</div>
              {service.pricingFrom && (
                <div style={{ fontSize: 22, fontWeight: 700, color: "#1a4a26", marginBottom: 4, fontFamily: "'Cormorant Garamond', serif" }}>
                  From {service.pricingFrom}
                </div>
              )}
              <p style={styles.serviceSidebarText}>
                Send us the project location, property type, and a quick summary of the scope. We will respond on WhatsApp with the next step.
              </p>
              <button style={{ ...styles.serviceBtn, width: "100%", justifyContent: "center" }} onClick={() => onContact(service.title)}>
                Get a Quote →
              </button>
            </div>
          </aside>
        </div>
      </section>

      <section style={{ ...styles.section, paddingTop: 0 }} className="section-main">
        <div style={styles.serviceListsGrid} className="service-detail-lists">
          <div style={styles.serviceListCard}>
            <div style={styles.serviceListEyebrow}>What This Service Covers</div>
            <ul style={styles.serviceList}>
              {service.inclusions.map((item) => (
                <li key={item} style={styles.serviceListItem}>{item}</li>
              ))}
            </ul>
          </div>

          <div style={styles.serviceListCard}>
            <div style={styles.serviceListEyebrow}>Best Suited For</div>
            <ul style={styles.serviceList}>
              {service.idealFor.map((item) => (
                <li key={item} style={styles.serviceListItem}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {service.serviceCards && service.serviceCards.length > 0 && (
        <section style={{ ...styles.section, paddingTop: 0 }} className="section-main">
          <div style={styles.sectionHeader}>
            <div style={styles.sectionEyebrow}>Service Breakdown</div>
            <div style={styles.greenRule} />
            <h2 style={styles.sectionH2}>{service.serviceCardsHeading || "What we cover."}</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {service.serviceCards.map((card) => (
              <div key={card.title} style={{ border: "1px solid rgba(20,31,22,0.12)", padding: "28px 28px 24px", background: "#fff" }}>
                <div style={{ fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "#5aad6e", fontWeight: 600, marginBottom: 8 }}>{card.eyebrow}</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(20px, 2vw, 26px)", fontWeight: 700, color: "#141f16", lineHeight: 1.2, marginBottom: 14 }}>{card.title}</h3>
                <p style={{ fontSize: 14, color: "#6b876f", lineHeight: 1.8, marginBottom: 16 }}>{card.description}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 16px" }}>
                  {card.bullets.map((b) => (
                    <li key={b} style={{ fontSize: 13, color: "#3d5c42", lineHeight: 1.7, paddingLeft: 14, position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: "#5aad6e" }}>—</span> {b}
                    </li>
                  ))}
                </ul>
                {card.warranty && (
                  <div style={{ fontSize: 12, fontWeight: 700, color: "#1a4a26", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>Warranty: {card.warranty}</div>
                )}
                <p style={{ fontSize: 12, color: "#6b876f", lineHeight: 1.6, borderTop: "1px solid rgba(20,31,22,0.08)", paddingTop: 12, margin: "8px 0 0" }}>
                  <strong style={{ color: "#141f16" }}>Best for:</strong> {card.bestFor}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {service.trustPoints && service.trustPoints.length > 0 && (
        <section style={{ ...styles.section, paddingTop: 0, background: "#f8faf8" }} className="section-main">
          <div style={styles.sectionHeader}>
            <div style={styles.sectionEyebrow}>Why Al Hadeeqa</div>
            <div style={styles.greenRule} />
            <h2 style={styles.sectionH2}>{service.trustHeading || "Why choose Al Hadeeqa?"}</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24, maxWidth: 1100, margin: "0 auto" }}>
            {service.trustPoints.map((point, i) => (
              <div key={point.title} style={{ padding: "24px 24px 20px", borderLeft: "3px solid #5aad6e", background: "#fff" }}>
                <div style={{ fontSize: 11, letterSpacing: "0.18em", color: "#5aad6e", fontWeight: 700, marginBottom: 8 }}>0{i + 1}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#141f16", lineHeight: 1.4, marginBottom: 10 }}>{point.title}</h3>
                <p style={{ fontSize: 14, color: "#6b876f", lineHeight: 1.8, margin: 0 }}>{point.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {service.videoUrl && (
        <section style={{ background: "#0d1a10", padding: "80px 64px" }} className="service-video-section">
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
            <div className="service-video-row">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="service-video"
                style={{ aspectRatio: "16/9", objectFit: "cover", display: "block" }}
              >
                <source src={service.videoUrl} type="video/mp4" />
              </video>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "#5aad6e", fontWeight: 700, marginBottom: 12 }}>In Progress</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, fontWeight: 700, color: "#fff", lineHeight: 1.2, marginBottom: 16 }}>
                  Built on site.<br />
                  <em style={{ color: "#5aad6e", fontStyle: "italic" }}>Managed by our team.</em>
                </h3>
                <p style={{ fontSize: 14, color: "rgba(255,255,255,0.62)", lineHeight: 1.85, margin: "0 0 24px" }}>
                  Every glass and aluminium installation is surveyed, fabricated to exact site measurements, and installed by Al Hadeeqa's licensed crew. This is what construction-standard glass work looks like on the ground.
                </p>
                <a href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#5aad6e", color: "#fff", padding: "11px 22px", textDecoration: "none", fontSize: 13, fontWeight: 700, letterSpacing: "0.07em" }}>
                  Request a Site Assessment →
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {service.gallery && service.gallery.length > 0 && (
        <section style={{ ...styles.section, paddingTop: 0 }} className="section-main">
          <div style={{ maxWidth: 1280, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }} className="fleet-gallery">
            {service.gallery.map((src, i) => (
              <div key={i} style={{ aspectRatio: "4/3", overflow: "hidden" }}>
                <img src={src} alt={`${service.title} ${i + 1}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </div>
            ))}
          </div>
        </section>
      )}

      {service.processSteps && service.processSteps.length > 0 && (
        <section style={{ ...styles.section, paddingTop: 0 }} className="section-main">
          <div style={styles.sectionHeader}>
            <div style={styles.sectionEyebrow}>How It Works</div>
            <div style={styles.greenRule} />
            <h2 style={styles.sectionH2}>{service.processHeading || "How it works."}</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 24, maxWidth: 1100, margin: "0 auto" }}>
            {service.processSteps.map((step) => (
              <div key={step.number} style={{ padding: "24px", border: "1px solid rgba(20,31,22,0.1)" }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 48, fontWeight: 700, color: "rgba(26,74,38,0.12)", lineHeight: 1, marginBottom: 12 }}>{step.number}</div>
                <h3 style={{ fontSize: 16, fontWeight: 700, color: "#141f16", marginBottom: 10 }}>{step.title}</h3>
                <p style={{ fontSize: 14, color: "#6b876f", lineHeight: 1.8, margin: 0 }}>{step.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {serviceFAQs.length > 0 && (
        <section style={{ ...styles.section, paddingTop: 0 }} className="section-main">
          <div style={{ maxWidth: 760 }}>
            <div style={styles.sectionEyebrow}>Common Questions</div>
            <div style={{ ...styles.greenRule, marginLeft: 0, margin: "12px 0 24px" }} />
            <h2 style={{ ...styles.sectionH2, textAlign: "left", fontSize: 30, marginBottom: 32 }}>
              Frequently asked about {service.title.toLowerCase()}.
            </h2>
            <div>
              {serviceFAQs.map((faq) => (
                <ServiceFAQItem key={faq.q} faq={faq} />
              ))}
            </div>
          </div>
        </section>
      )}

      {service.relatedArticle && (
        <section style={{ ...styles.section, paddingTop: 0 }} className="section-main">
          <div style={{ maxWidth: 760 }}>
            <div style={styles.sectionEyebrow}>Related Reading</div>
            <div style={{ ...styles.greenRule, marginLeft: 0, margin: "12px 0 24px" }} />
            <a
              href={service.relatedArticle.href}
              style={{ display: "block", textDecoration: "none", border: "1px solid rgba(20,31,22,0.12)", padding: "24px 28px", background: "#f4f8f5" }}
            >
              <div style={{ fontSize: 11, letterSpacing: "0.16em", textTransform: "uppercase", color: "#5aad6e", fontWeight: 700, marginBottom: 8 }}>
                Article · {service.relatedArticle.published}
              </div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(18px, 2vw, 24px)", fontWeight: 700, color: "#141f16", lineHeight: 1.3, marginBottom: 10 }}>
                {service.relatedArticle.title}
              </h3>
              <p style={{ fontSize: 14, color: "#6b876f", lineHeight: 1.75, margin: 0 }}>
                {service.relatedArticle.desc}
              </p>
              <div style={{ marginTop: 14, fontSize: 13, fontWeight: 700, color: "#1a4a26" }}>Read the checklist →</div>
            </a>
          </div>
        </section>
      )}

      {relatedServices.length > 0 && (
        <section style={{ ...styles.section, paddingTop: 0 }} className="section-main">
          <div style={styles.sectionHeader}>
            <div style={styles.sectionEyebrow}>Related Services</div>
            <div style={styles.greenRule} />
            <h2 style={styles.sectionH2}>Often paired with {service.title.toLowerCase()}.</h2>
            <p style={styles.sectionSub}>
              Many clients use Al Hadeeqa across more than one scope. Here are the services most commonly combined with this one.
            </p>
          </div>
          <div style={styles.servicesGrid} className="services-grid">
            {relatedServices.map((relatedService, index) => (
              <ServicePreviewCard key={relatedService.id} service={relatedService} index={index} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
