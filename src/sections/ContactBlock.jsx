import { useEffect, useState } from "react";
import { CONTACT_PHONE_DISPLAY, CONTACT_TEL_URL, CONTACT_WHATSAPP_URL } from "../constants/contact";
import { color, container, type } from "../styles/tokens";
import { buildEnquiry, sendEnquiry } from "../utils/enquiry";

const ROWS = [
  ["WhatsApp", CONTACT_PHONE_DISPLAY, CONTACT_WHATSAPP_URL],
  ["Phone", CONTACT_PHONE_DISPLAY, CONTACT_TEL_URL],
  ["Email", "alhadeeqallc@gmail.com", "mailto:alhadeeqallc@gmail.com"],
];

export const SERVICE_FIELD = {
  name: "service",
  label: "What do you need?",
  type: "select",
  isService: true,
  options: [
    "Villa construction",
    "Remodeling or extension",
    "G+1 building",
    "Equipment rental",
    "Dewatering & shoring (Sharjah / Ajman)",
    "Epoxy flooring",
    "Doors",
    "Something else",
  ],
};

export const DETAILS_FIELD = { name: "details", label: "Project details (optional)", summary: "Project details", type: "textarea" };

function initialValue(field) {
  if (field.value !== undefined) return field.value;
  if (field.type === "select" || field.type === "chips") return field.options[0];
  if (field.type === "checks") return [];
  if (field.type === "check") return false;
  return "";
}

function Field({ field, value, onChange }) {
  if (field.type === "chips") {
    return (
      <div role="group" aria-label={field.label}>
        <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 10 }}>{field.label}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {field.options.map((option) => (
            <button key={option} type="button" className="rf-filter rf-filter-small" aria-pressed={option === value} onClick={() => onChange(option)}>
              {option}
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (field.type === "checks") {
    return (
      <fieldset style={{ border: 0, padding: 0, margin: 0, minWidth: 0 }}>
        <legend style={{ fontSize: 13, fontWeight: 500, padding: 0, marginBottom: 8 }}>{field.label}</legend>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {field.options.map((option) => (
            <label key={option} className="rf-check rf-check-box">
              <input
                type="checkbox"
                checked={value.includes(option)}
                onChange={(event) =>
                  onChange(field.options.filter((o) => (o === option ? event.target.checked : value.includes(o))))
                }
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>
    );
  }

  if (field.type === "check") {
    return (
      <label className="rf-check">
        <input type="checkbox" checked={value} onChange={(event) => onChange(event.target.checked)} />
        {field.label}
      </label>
    );
  }

  const control = { className: "rf-input", value, onChange: (event) => onChange(event.target.value) };
  return (
    <label className="rf-field">
      {field.label}
      {field.type === "select" && (
        <select {...control}>
          {field.options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      )}
      {field.type === "textarea" && <textarea rows={field.rows || 3} {...control} />}
      {(!field.type || field.type === "tel") && (
        <input type={field.type || "text"} placeholder={field.placeholder} autoComplete={field.autoComplete} {...control} />
      )}
    </label>
  );
}

export const NAME_ROW = [
  { name: "name", label: "Your name", summary: "Name", autoComplete: "name" },
  { name: "phone", label: "WhatsApp number", summary: "Phone", type: "tel", placeholder: "+971", autoComplete: "tel" },
];

/**
 * The enquiry form. Sending it opens WhatsApp with the message written out.
 *
 * rows      list of fields; an inner array puts its fields side by side.
 *           A field's optionsFor(values) can narrow a select by the other answers.
 * service   named in the message, unless a field has isService
 * prefill   { fieldName: value } sets fields from outside, e.g. a "Check" button
 * footnote  (values) => content under the button
 */
export function EnquiryForm({ rows, service, prefill, className = "", footnote, children }) {
  const all = rows.flat();
  const [entered, setEntered] = useState(() => Object.fromEntries(all.map((field) => [field.name, initialValue(field)])));

  useEffect(() => {
    if (prefill) setEntered((current) => ({ ...current, ...prefill }));
  }, [prefill]);

  // A choice that is no longer on offer falls back to the first one that is
  const values = { ...entered };
  const optionsOf = (field) => (field.optionsFor ? field.optionsFor(entered) : field.options);
  all.forEach((field) => {
    if (field.optionsFor && !optionsOf(field).includes(values[field.name])) values[field.name] = optionsOf(field)[0];
  });

  const submit = (event) => {
    event.preventDefault();
    const serviceField = all.find((field) => field.isService);
    const lines = all
      .filter((field) => field !== serviceField)
      .map((field) => [field.summary || field.label, field.type === "check" ? (values[field.name] ? "Yes" : "") : values[field.name]]);
    sendEnquiry(buildEnquiry(serviceField ? values[serviceField.name] : service, lines));
  };

  const renderField = (field) => (
    <Field
      key={field.name}
      field={{ ...field, options: optionsOf(field) }}
      value={values[field.name]}
      onChange={(value) => setEntered((current) => ({ ...current, [field.name]: value }))}
    />
  );

  return (
    <form className={`rf-form ${className}`} onSubmit={submit}>
      {children}
      {rows.map((row) =>
        Array.isArray(row) ? (
          <div key={row[0].name} className="rf-form-row">{row.map(renderField)}</div>
        ) : (
          renderField(row)
        )
      )}
      <button type="submit" className="rf-btn rf-submit">Send via WhatsApp</button>
      {footnote?.(values)}
    </form>
  );
}

// The contact section that closes every page. fields follow the name and number.
export default function ContactBlock({ title, formTitle, service, fields = [SERVICE_FIELD, DETAILS_FIELD], prefill }) {
  return (
    <section
      id="contact"
      className="rf rf-dark"
      style={{ background: color.contactGreen, color: color.onDark, padding: "96px 5% 104px", scrollMarginTop: 104 }}
    >
      <div style={{ ...container, display: "flex", flexWrap: "wrap", gap: "48px 72px", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 380px", minWidth: 0 }}>
          <div style={{ ...type.eyebrow, color: color.mint }}>Reach out</div>
          <h2 style={{ fontSize: "clamp(34px, 3.8vw, 50px)", lineHeight: 1.08, marginTop: 16, color: "#ffffff" }}>{title}</h2>
          <div className="rf-contact-rows">
            {ROWS.map(([label, value, href]) => (
              <a key={label} href={href} {...(label === "WhatsApp" ? { target: "_blank", rel: "noreferrer" } : {})}>
                <span style={{ color: color.onDarkMuted }}>{label}</span>
                <span style={{ color: "#ffffff" }}>{value}</span>
              </a>
            ))}
          </div>
        </div>
        <EnquiryForm rows={[NAME_ROW, ...fields]} service={service} prefill={prefill}>
          <h3 style={{ fontSize: 30 }}>{formTitle}</h3>
          <p style={{ margin: "-6px 0 6px", fontSize: 14, color: color.textMuted }}>We reply on WhatsApp within 2 hours.</p>
        </EnquiryForm>
      </div>
    </section>
  );
}
