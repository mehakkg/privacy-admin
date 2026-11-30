/**
 * External portal IA (DPDP_Left_Nav_by_Role_v2.xlsx sheets 6 & 7). Data Principal
 * and Data Processor are NOT in the internal role switcher — they get their own
 * flat, task-led navs and a home screen. Pure data.
 */
export type PortalKey = "principal" | "processor";

export interface PortalNavItem { key: string; label: string; href: string; badge?: number; ext?: boolean }
export interface PortalStat { label: string; value: string; tone?: "red" | "yellow" | "green" | "blue" | "gray" }
export interface PortalRow { title: string; meta: string; status?: string; statusTone?: "red" | "yellow" | "green" | "blue" | "gray" }
export interface PortalSection { title: string; rows: PortalRow[] }
export interface Portal {
  key: PortalKey;
  title: string;
  who: string;
  initials: string;
  tagline: string;
  nav: PortalNavItem[];
  stats: PortalStat[];
  sections: PortalSection[];
}

function base(key: PortalKey) { return `/portal/${key}`; }

export const PORTALS: Record<PortalKey, Portal> = {
  // 6 Data Principal — external self-service portal
  principal: {
    key: "principal",
    title: "Your privacy",
    who: "Rahul Kapoor",
    initials: "RK",
    tagline: "See what Meridian holds about you, manage consent, and track your requests.",
    nav: [
      { key: "home", label: "Home", href: base("principal") },
      { key: "my-consents", label: "My consents", href: `${base("principal")}/my-consents` },
      { key: "my-requests", label: "My requests", href: `${base("principal")}/my-requests`, badge: 1 },
      { key: "grievances", label: "Grievances", href: `${base("principal")}/grievances`, badge: 1 },
      { key: "notices", label: "Notices", href: `${base("principal")}/notices`, badge: 2 },
      { key: "profile", label: "Profile & nominee", href: `${base("principal")}/profile` },
    ],
    stats: [
      { label: "Data points held", value: "8", tone: "blue" },
      { label: "Active consents", value: "5", tone: "green" },
      { label: "Open requests", value: "1", tone: "yellow" },
      { label: "Unread notices", value: "2", tone: "yellow" },
    ],
    sections: [
      { title: "Your latest request", rows: [
        { title: "Erasure request · REQ-1042", meta: "Submitted 11 Nov · tracking REQ-1042", status: "In progress", statusTone: "yellow" },
      ] },
      { title: "Data we hold & why", rows: [
        { title: "Identity & contact", meta: "Name, DOB, address, mobile, email", status: "KYC / account", statusTone: "blue" },
        { title: "Account & transactions", meta: "Account number, transaction history", status: "Service", statusTone: "blue" },
        { title: "Marketing profile", meta: "Preferences, campaign history", status: "Consent", statusTone: "green" },
      ] },
      { title: "Recent notices", rows: [
        { title: "Mobile-banking privacy notice v3", meta: "Published 24 Nov", status: "Unread", statusTone: "yellow" },
        { title: "48-hour erasure notice", meta: "For REQ-1042", status: "Action needed", statusTone: "red" },
      ] },
    ],
  },

  // 7 Data Processor — external, contract-scoped portal
  processor: {
    key: "processor",
    title: "Processor portal",
    who: "Kestrel Data Services",
    initials: "KD",
    tagline: "Instructions, evidence and disclosures across the Fiduciaries you serve.",
    nav: [
      { key: "home", label: "Home", href: base("processor") },
      { key: "instructions", label: "Instructions", href: `${base("processor")}/instructions`, badge: 3 },
      { key: "evidence", label: "Evidence", href: `${base("processor")}/evidence`, badge: 1 },
      { key: "incidents", label: "Incidents", href: `${base("processor")}/incidents` },
      { key: "sub-processors", label: "Sub-processors", href: `${base("processor")}/sub-processors`, badge: 1 },
      { key: "audit-requests", label: "Audit requests", href: `${base("processor")}/audit-requests`, badge: 2 },
      { key: "clients", label: "Clients & retention", href: `${base("processor")}/clients` },
      { key: "assessments", label: "Assessments", href: "/tprm", ext: true },
    ],
    stats: [
      { label: "Open instructions", value: "3", tone: "red" },
      { label: "Evidence awaiting acceptance", value: "1", tone: "yellow" },
      { label: "Audit requests", value: "2", tone: "yellow" },
      { label: "Sub-processor approvals", value: "1", tone: "blue" },
    ],
    sections: [
      { title: "Instructions due", rows: [
        { title: "Delete customer 88421 — all systems", meta: "Meridian Financial · REQ-1042", status: "18h 24m", statusTone: "red" },
        { title: "Access export — customer 77310", meta: "Meridian Financial · REQ-1051", status: "2d 6h", statusTone: "yellow" },
        { title: "Delete marketing profile batch", meta: "Northwind Bank · REQ-5521", status: "4d", statusTone: "gray" },
      ] },
      { title: "Disclosure status per client", rows: [
        { title: "Meridian Financial Services", meta: "Sub-processor: CloudArchive Ltd", status: "Awaiting approval", statusTone: "yellow" },
        { title: "Northwind Bank", meta: "All disclosures current", status: "Approved", statusTone: "green" },
      ] },
      { title: "Audit requests", rows: [
        { title: "Deletion evidence package", meta: "Meridian · short-notice audit", status: "Open", statusTone: "yellow" },
        { title: "Retention configuration proof", meta: "Northwind · annual review", status: "Open", statusTone: "yellow" },
      ] },
    ],
  },
};

export const PORTAL_KEYS: PortalKey[] = ["principal", "processor"];
