export const WaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

export const FbIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.88 3.77-3.88 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
  </svg>
);

export const IgIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M7.75 2h8.5A5.75 5.75 0 0122 7.75v8.5A5.75 5.75 0 0116.25 22h-8.5A5.75 5.75 0 012 16.25v-8.5A5.75 5.75 0 017.75 2zm0 1.9A3.85 3.85 0 003.9 7.75v8.5a3.85 3.85 0 003.85 3.85h8.5a3.85 3.85 0 003.85-3.85v-8.5a3.85 3.85 0 00-3.85-3.85h-8.5zm8.95 1.45a1.15 1.15 0 110 2.3 1.15 1.15 0 010-2.3zM12 7a5 5 0 110 10 5 5 0 010-10zm0 1.9a3.1 3.1 0 100 6.2 3.1 3.1 0 000-6.2z" />
  </svg>
);

export const BrandIcon = ({ id }) => {
  if (id === "furnishings") return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9,22 9,12 15,12 15,22"/>
    </svg>
  );
  if (id === "interiors") return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7.5" height="7.5"/>
      <rect x="13.5" y="3" width="7.5" height="7.5"/>
      <rect x="3" y="13.5" width="7.5" height="7.5"/>
      <rect x="13.5" y="13.5" width="7.5" height="7.5"/>
    </svg>
  );
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12,2 22,8.5 22,15.5 12,22 2,15.5 2,8.5"/>
      <line x1="12" y1="22" x2="12" y2="15.5"/>
      <line x1="22" y1="8.5" x2="12" y2="15.5"/>
      <line x1="2" y1="8.5" x2="12" y2="15.5"/>
    </svg>
  );
};

export const EQUIPMENT_ICONS = {
  excavators: (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="30" width="18" height="10" rx="1"/>
      <circle cx="9" cy="40" r="3"/><circle cx="17" cy="40" r="3"/>
      <path d="M22 35h6l8-12 6 4-6 8h-8"/>
      <path d="M28 23l4-10 8 3-4 10"/>
    </svg>
  ),
  "dewatering-pumps": (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M24 6 C18 16 12 20 12 26a12 12 0 0024 0c0-6-6-10-12-20z"/>
      <path d="M24 30v6M20 33h8"/>
    </svg>
  ),
  "concrete-pumps": (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="28" width="20" height="12" rx="1"/>
      <circle cx="10" cy="40" r="3"/><circle cx="18" cy="40" r="3"/>
      <path d="M24 34h6l10-18"/>
      <path d="M34 16l4-4 4 4M38 12v12"/>
    </svg>
  ),
  cranes: (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="12" y1="44" x2="12" y2="8"/>
      <line x1="12" y1="8" x2="42" y2="14"/>
      <line x1="12" y1="8" x2="4" y2="16"/>
      <line x1="28" y1="11" x2="28" y2="28"/>
      <rect x="24" y="28" width="8" height="6" rx="1"/>
    </svg>
  ),
  compactors: (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="10" y="18" width="28" height="14" rx="2"/>
      <ellipse cx="24" cy="38" rx="14" ry="5"/>
      <line x1="18" y1="18" x2="18" y2="10"/>
      <line x1="30" y1="18" x2="30" y2="10"/>
      <line x1="18" y1="10" x2="30" y2="10"/>
    </svg>
  ),
  generators: (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="14" width="36" height="22" rx="2"/>
      <path d="M26 20l-6 8h8l-6 8"/>
      <line x1="6" y1="36" x2="4" y2="40"/><line x1="42" y1="36" x2="44" y2="40"/>
    </svg>
  ),
  "dump-trucks": (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 32V20h24l6 12H4z"/>
      <path d="M28 20l6-8h6l4 8"/>
      <path d="M28 20h16v12h-4"/>
      <circle cx="10" cy="38" r="4"/><circle cx="36" cy="38" r="4"/>
    </svg>
  ),
  scaffolding: (
    <svg width="36" height="36" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="10" y1="6" x2="10" y2="44"/>
      <line x1="24" y1="6" x2="24" y2="44"/>
      <line x1="38" y1="6" x2="38" y2="44"/>
      <line x1="6" y1="14" x2="42" y2="14"/>
      <line x1="6" y1="24" x2="42" y2="24"/>
      <line x1="6" y1="34" x2="42" y2="34"/>
    </svg>
  ),
};
