/* ─────────────────────────────────────────────────────
   WEITMAXX — Application Category Icons
   Thin‑stroke, 24×24 SVG line‑art, consistent style.
   Usage:  import { IconFactory, IconMining } from '../components/AppIcons';
   ──────────────────────────────────────────────────── */

const P = { fill: 'none', stroke: 'currentColor', strokeWidth: '1.6', strokeLinecap: 'round', strokeLinejoin: 'round' };

export const IconFactory = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <path d="M2 20V10l5-4v4l5-4v4l5-4v14H2z" />
        <rect x="6" y="14" width="3" height="6" rx="0.5" />
        <rect x="11" y="14" width="3" height="6" rx="0.5" />
        <line x1="2" y1="20" x2="22" y2="20" />
        <line x1="17" y1="12" x2="17" y2="20" />
    </svg>
);

export const IconMining = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <path d="M14 4l6 6-9 9-2-2 7-7-4-4-7 7-2-2L12 2l2 2z" />
        <line x1="3" y1="21" x2="9" y2="15" />
        <circle cx="5.5" cy="18.5" r="1" />
    </svg>
);

export const IconWheat = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <line x1="12" y1="22" x2="12" y2="6" />
        <path d="M12 6 C12 6 8 2 4 4" />
        <path d="M12 6 C12 6 16 2 20 4" />
        <path d="M12 10 C12 10 8 6 4 8" />
        <path d="M12 10 C12 10 16 6 20 8" />
        <path d="M12 14 C12 14 8 10 5 12" />
        <path d="M12 14 C12 14 16 10 19 12" />
    </svg>
);

export const IconTruck = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <path d="M1 3h13v13H1z" />
        <path d="M14 8h4l3 4v5h-7V8z" />
        <circle cx="5.5" cy="18.5" r="2" />
        <circle cx="18.5" cy="18.5" r="2" />
    </svg>
);

export const IconRecycle = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <path d="M12 2L7 10h3v3l-5 7h10l-2-3" />
        <path d="M17 10h3L12 2" />
        <path d="M7 20h10" />
        <path d="M10 13v7" />
    </svg>
);

export const IconConstruction = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <rect x="2" y="16" width="20" height="4" rx="1" />
        <path d="M4 16V8h16v8" />
        <path d="M8 16V10M12 16V8M16 16V10" />
        <path d="M2 8h20" />
        <path d="M6 8V4h12v4" />
    </svg>
);

export const IconShip = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <path d="M2 20c2-2 5-2 7 0s5 2 7 0 3-1 4-1" />
        <path d="M4 15l-1 3h18l-3-8H6L4 15z" />
        <line x1="12" y1="7" x2="12" y2="3" />
        <path d="M8 7h8" />
        <path d="M10 3h4" />
    </svg>
);

export const IconSteel = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <rect x="2" y="9" width="20" height="6" rx="1" />
        <rect x="5" y="5" width="4" height="4" />
        <rect x="15" y="5" width="4" height="4" />
        <line x1="7" y1="15" x2="7" y2="19" />
        <line x1="17" y1="15" x2="17" y2="19" />
        <line x1="4" y1="19" x2="20" y2="19" />
    </svg>
);

export const IconOilDrum = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <path d="M6 4h12v16a1 1 0 01-1 1H7a1 1 0 01-1-1V4z" />
        <path d="M4 4h16" />
        <ellipse cx="12" cy="4" rx="6" ry="2" />
        <line x1="9" y1="10" x2="15" y2="10" />
        <line x1="9" y1="14" x2="15" y2="14" />
    </svg>
);

export const IconFlask = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <path d="M9 3h6M9 3v8L4 19a1 1 0 00.9 1.5h14.2A1 1 0 0020 19l-5-8V3" />
        <line x1="8" y1="16" x2="11" y2="16" />
        <line x1="6" y1="18.5" x2="10" y2="18.5" />
    </svg>
);

export const IconWarehouse = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <path d="M2 9L12 3l10 6v12H2V9z" />
        <rect x="8" y="14" width="8" height="7" />
        <line x1="8" y1="17" x2="16" y2="17" />
        <line x1="12" y1="14" x2="12" y2="21" />
    </svg>
);

export const IconPackage = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <path d="M20 7l-8-4-8 4v10l8 4 8-4V7z" />
        <path d="M12 3v18" />
        <path d="M3.3 7l8.7 4 8.7-4" />
        <line x1="7" y1="5" x2="16" y2="9.5" />
    </svg>
);

export const IconPharma = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
);

export const IconColdStorage = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <line x1="12" y1="2" x2="12" y2="22" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <line x1="4.9" y1="4.9" x2="19.1" y2="19.1" />
        <line x1="19.1" y1="4.9" x2="4.9" y2="19.1" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

export const IconGear = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <circle cx="12" cy="12" r="3" />
        <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
);

export const IconAggregate = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <circle cx="6" cy="15" r="3" />
        <circle cx="14" cy="17" r="2.5" />
        <circle cx="18" cy="12" r="2" />
        <circle cx="10" cy="10" r="2.5" />
        <circle cx="19" cy="18" r="1.5" />
        <circle cx="4" cy="10" r="1.5" />
    </svg>
);

export const IconBrick = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <rect x="2" y="4" width="9" height="5" rx="0.5" />
        <rect x="13" y="4" width="9" height="5" rx="0.5" />
        <rect x="2" y="11" width="5" height="5" rx="0.5" />
        <rect x="9" y="11" width="7" height="5" rx="0.5" />
        <rect x="18" y="11" width="4" height="5" rx="0.5" />
        <rect x="2" y="18" width="9" height="4" rx="0.5" />
        <rect x="13" y="18" width="9" height="4" rx="0.5" />
    </svg>
);

export const IconRetail = () => (
    <svg viewBox="0 0 24 24" {...P} aria-hidden="true">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
    </svg>
);
