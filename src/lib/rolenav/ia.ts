/**
 * Role-driven Information Architecture (from DPDP_Left_Nav_by_Role_v2.xlsx).
 *
 * ONE master IA for the 5 internal roles, filtered + re-ordered per role.
 * A page lives at the same route for everyone; only the access level and the
 * nav order change. Macro groups: OPERATE · CONFIGURE · GOVERN & REVIEW · SETTINGS.
 *
 * This is a PURE data module (no engine/db imports) so both the server Shell and
 * client components can read it. Access Matrix = source of truth; role order and
 * badges come from the per-role sheets.
 */

export type Macro = "OPERATE" | "CONFIGURE" | "GOVERN & REVIEW" | "SETTINGS";
export type RoleKey = "admin" | "dpo" | "ciso" | "grievance_officer" | "legal";
export type Access = "Full" | "Author" | "Approve" | "Implement" | "Contribute" | "Read" | "—";

export const ROLE_KEYS: RoleKey[] = ["admin", "dpo", "ciso", "grievance_officer", "legal"];
export const ROLE_SHORT: Record<RoleKey, string> = {
  admin: "Admin", dpo: "DPO", ciso: "CISO", grievance_officer: "Grievance Officer", legal: "Legal / Procurement",
};

/** Expand a [Admin, DPO, CISO, GO, Legal] tuple into a per-role access map. */
function acc(a: Access, d: Access, c: Access, g: Access, l: Access): Record<RoleKey, Access> {
  return { admin: a, dpo: d, ciso: c, grievance_officer: g, legal: l };
}

export interface SubTab {
  key: string;
  label: string;
  href: string;
  access: Record<RoleKey, Access>;
  isNew?: boolean;
}
export interface Module {
  key: string;
  macro: Macro;
  label: string;
  /** Per-role label overrides (e.g. DPO/CISO see "Policy" where Admin sees "Approved policy"). */
  labelByRole?: Partial<Record<RoleKey, string>>;
  isNew?: boolean;
  subs?: SubTab[];
  /** Leaf modules: single destination + access instead of subs. */
  leafAccess?: Record<RoleKey, Access>;
  leafHref?: string;
  /** Short note shown on the module scaffold page. */
  basis?: string;
}

/** ---- Master IA (Access Matrix) ---- */
export const MODULES: Module[] = [
  // OPERATE ------------------------------------------------------------------
  {
    key: "rights-requests", macro: "OPERATE", label: "Rights Requests",
    basis: "Admin owns the 21 DPRR tasks; DPO oversees; GO reads the original request context.",
    subs: [
      { key: "requests", label: "Requests", href: "/requests", access: acc("Full", "Read", "—", "Read", "—") },
      { key: "identity-matching", label: "Identity matching", href: "/requests/identity-matching", access: acc("Full", "Approve", "—", "—", "—") },
      { key: "deletion-instructions", label: "Deletion instructions", href: "/requests/deletion-instructions", access: acc("Full", "Read", "—", "—", "—") },
      { key: "sla-routing", label: "SLA & routing", href: "/requests/sla", access: acc("Full", "Read", "—", "—", "—") },
    ],
  },
  {
    key: "grievances", macro: "OPERATE", label: "Grievances", isNew: true,
    basis: "Grievance Officer's home — 34 tasks with no nav home today. Queue sorted by 90-day deadline (Rule 14(3)).",
    subs: [
      { key: "cases", label: "Cases", href: "/grievances", access: acc("—", "Read", "—", "Full", "—") },
      { key: "appeals", label: "Appeals", href: "/grievances/appeals", access: acc("—", "Read", "—", "Full", "—") },
      { key: "board", label: "Board packs", href: "/grievances/board", access: acc("—", "Read", "—", "Full", "—") },
      { key: "reports", label: "Reports", href: "/grievances/reports", access: acc("—", "Read", "—", "Full", "—") },
      { key: "settings", label: "Response period", href: "/grievances/settings", access: acc("—", "Author", "—", "Read", "—") },
    ],
  },
  {
    key: "grievance-tasks", macro: "OPERATE", label: "Grievance tasks",
    leafHref: "/grievance-tasks", leafAccess: acc("Full", "Full", "—", "—", "—"),
    basis: "The GO's requests for a fact, evidence, an action or a ruling — answered once with evidence, landing back on the case (closes the Admin audit's Severity 4 & 5).",
  },
  {
    key: "breach", macro: "OPERATE", label: "Breach",
    basis: "CISO owns incident response (9 tasks). DPO is board-notification owner; Admin reads systems they run.",
    subs: [
      { key: "incidents", label: "Incidents", href: "/breach/incidents", access: acc("Read", "Read", "Full", "—", "Read") },
      { key: "investigation", label: "Investigation", href: "/breach/investigation", access: acc("Read", "Read", "Full", "—", "—") },
      { key: "notifications", label: "Notifications & Board reporting", href: "/breach/notifications", access: acc("Read", "Approve", "Contribute", "—", "—") },
    ],
  },
  {
    key: "vendor-risk", macro: "OPERATE", label: "Vendor Risk",
    basis: "Legal owns the vendor lifecycle. CISO owns the security-posture assessment section. Admin wires processors.",
    subs: [
      { key: "register", label: "Register", href: "/vendor-risk/register", access: acc("Contribute", "Read", "Read", "—", "Full") },
      { key: "assessments", label: "Assessments", href: "/vendor-risk/assessments", access: acc("Contribute", "Read", "Contribute", "—", "Full") },
      { key: "contracts-dpas", label: "Contracts & DPAs", href: "/module/vendor-risk/contracts-dpas", access: acc("—", "Read", "Read", "—", "Full"), isNew: true },
      { key: "sub-processors", label: "Sub-processor disclosures", href: "/vendor-risk/sub-processor-disclosures", access: acc("Read", "Approve", "Read", "—", "Contribute") },
    ],
  },
  {
    key: "access", macro: "OPERATE", label: "Access",
    basis: "Admin owns joiner/leaver (12 tasks) as an IAM overlay. CISO reads for Rule 6 control tracking.",
    subs: [
      { key: "access-changes", label: "Access changes", href: "/access/changes", access: acc("Full", "—", "Read", "—", "—") },
      { key: "access-review", label: "Access review", href: "/access/drift", access: acc("Full", "—", "Read", "—", "—") },
      { key: "dormant", label: "Dormant accounts", href: "/access/dormant", access: acc("Full", "—", "Read", "—", "—") },
    ],
  },
  // CONFIGURE ----------------------------------------------------------------
  {
    key: "data-map", macro: "CONFIGURE", label: "Data Map",
    basis: "Activity → Element → Purpose → Processor. Purposes are 'Set by DPO'; ROPA is DPO-authored.",
    subs: [
      { key: "inventory", label: "Inventory", href: "/data-map/inventory", access: acc("Full", "Read", "Read", "—", "—") },
      { key: "processing-activities", label: "Processing activities", href: "/data-map/processing-activities", access: acc("Full", "Approve", "Read", "—", "Read") },
      { key: "data-flow", label: "Data flow", href: "/data-map/flow", access: acc("Full", "Read", "Read", "—", "Read") },
      { key: "ropa", label: "ROPA", href: "/discovery/ropa", access: acc("Read", "Author", "—", "—", "—") },
    ],
  },
  {
    key: "data-protection", macro: "CONFIGURE", label: "Data Protection",
    basis: "CISO authors protection rules & masking (Rule 6 safeguards); Admin implements; DPO authors retention.",
    subs: [
      { key: "protection-rules", label: "Protection rules", href: "/data-protection/rules", access: acc("Implement", "Read", "Author", "—", "—") },
      { key: "masking-policy", label: "Masking policy", href: "/data-flow/masking-policy", access: acc("Implement", "Read", "Author", "—", "—") },
      { key: "retention", label: "Retention schedules", href: "/data-protection/retention", access: acc("Implement", "Author", "—", "—", "—") },
    ],
  },
  {
    key: "consent", macro: "CONFIGURE", label: "Consent & Notices",
    basis: "Admin drafts/publishes (16 consent + 10 cookie tasks); DPO approves notices and owns cookie categories.",
    subs: [
      { key: "notices", label: "Notices", href: "/consent/notices", access: acc("Full", "Approve", "—", "—", "—") },
      { key: "consent-collection", label: "Consent collection", href: "/consent/collection-points", access: acc("Full", "Read", "—", "—", "—") },
      { key: "consent-records", label: "Consent records", href: "/consent/records", access: acc("Full", "Read", "—", "—", "—") },
      { key: "cookies", label: "Cookies", href: "/consent/cookies", access: acc("Implement", "Read", "—", "—", "—") },
    ],
  },
  // GOVERN & REVIEW ----------------------------------------------------------
  {
    key: "approvals", macro: "GOVERN & REVIEW", label: "Approvals", isNew: true,
    leafHref: "/approvals", leafAccess: acc("—", "Full", "Full", "—", "—"),
    basis: "One inbox for the 7+ approval gates scattered across workflows. Badge = pending count.",
  },
  {
    key: "escalations", macro: "GOVERN & REVIEW", label: "Escalations",
    leafHref: "/escalations", leafAccess: acc("Full", "Full", "Contribute", "Contribute", "Contribute"),
    basis: "Admin raises, DPO rules, Admin executes (WF-GR-03). GO raises internally; Legal receives DPA routing.",
  },
  {
    key: "evidence", macro: "GOVERN & REVIEW", label: "Evidence requests",
    leafHref: "/audit-trail/evidence", leafAccess: acc("Full", "Contribute", "—", "Contribute", "—"),
    basis: "GO requests audit evidence; Admin fulfils (WF-GR-02).",
  },
  {
    key: "audit", macro: "GOVERN & REVIEW", label: "Audit log",
    leafHref: "/audit", leafAccess: acc("Read", "Read", "Read", "Read", "Read"),
    basis: "System-written, never editable. Scope filtered by role (GO: own cases; Legal: vendor events).",
  },
  {
    key: "policy", macro: "GOVERN & REVIEW", label: "Approved policy",
    labelByRole: { dpo: "Policy", ciso: "Policy" },
    leafHref: "/governance", leafAccess: acc("Read", "Author", "Read", "—", "—"),
    basis: "Tabs: Purposes · Cookie categories · Notice standards · Entity policies. Same route; DPO edits, others read.",
  },
  {
    key: "dpia", macro: "GOVERN & REVIEW", label: "Risk assessments (DPIA)", isNew: true,
    leafHref: "/module/dpia", leafAccess: acc("—", "Author", "Contribute", "—", "—"),
    basis: "DPO's 18 DPIA tasks — second-largest cluster, no home today. CISO co-reviews algorithmic risk.",
  },
  {
    key: "risk-reports", macro: "GOVERN & REVIEW", label: "Risk & Reports",
    basis: "DPO board reporting + auditor findings + regulatory change. Admin/CISO are remediation owners.",
    subs: [
      { key: "risk-dashboard", label: "Risk dashboard", href: "/analytics/risk", access: acc("Contribute", "Full", "Read", "—", "—") },
      { key: "compliance-score", label: "Compliance score", href: "/module/risk-reports/compliance-score", access: acc("—", "Full", "—", "—", "—"), isNew: true },
      { key: "audit-findings", label: "Audit findings", href: "/module/risk-reports/audit-findings", access: acc("Contribute", "Full", "Contribute", "—", "—"), isNew: true },
      { key: "regulatory-change", label: "Regulatory change", href: "/module/risk-reports/regulatory-change", access: acc("—", "Full", "—", "—", "—"), isNew: true },
      { key: "reports", label: "Reports", href: "/reports", access: acc("Full", "Full", "Read", "Full", "Read") },
    ],
  },
  // SETTINGS -----------------------------------------------------------------
  {
    key: "settings", macro: "SETTINGS", label: "Settings",
    basis: "Admin owns org config, RBAC and connectors. CISO approves integrations. DPO sets SDF/entity policy.",
    subs: [
      { key: "org-entities", label: "Organization & entities", href: "/settings/organization", access: acc("Full", "Author", "—", "—", "—") },
      { key: "users", label: "Users", href: "/settings/users", access: acc("Full", "—", "—", "—", "—") },
      { key: "connectors", label: "Connectors", href: "/integrations", access: acc("Full", "—", "Approve", "—", "—") },
      { key: "connection-health", label: "Connection health", href: "/integrations/health", access: acc("Full", "—", "Read", "—", "—") },
      { key: "notifications", label: "Notifications", href: "/notifications", access: acc("Full", "Contribute", "Contribute", "Contribute", "Contribute") },
    ],
  },
];

export const MODULE_BY_KEY: Record<string, Module> = Object.fromEntries(MODULES.map((m) => [m.key, m]));

/** ---- Per-role nav order (from role sheets). Module key + optional badge. ---- */
export interface OrderItem { key: string; badge?: number; badgeLabel?: string }
export const ROLE_ORDER: Record<RoleKey, OrderItem[]> = {
  // 1 Admin — OPERATE → CONFIGURE → GOVERN → SETTINGS (baseline)
  admin: [
    { key: "rights-requests", badge: 7, badgeLabel: "open requests" },
    { key: "grievance-tasks", badge: 3, badgeLabel: "grievance tasks" },
    { key: "breach", badge: 2, badgeLabel: "open incidents" },
    { key: "vendor-risk" },
    { key: "access", badge: 3, badgeLabel: "accounts flagged" },
    { key: "data-map" },
    { key: "data-protection" },
    { key: "consent", badge: 1, badgeLabel: "notices awaiting DPO" },
    { key: "escalations", badge: 4, badgeLabel: "open escalations" },
    { key: "evidence", badge: 2, badgeLabel: "open evidence requests" },
    { key: "audit" },
    { key: "policy" },
    { key: "risk-reports", badge: 2, badgeLabel: "findings assigned to me" },
    { key: "settings", badge: 1, badgeLabel: "unhealthy connectors" },
  ],
  // 2 DPO — GOVERN → CONFIGURE → OPERATE → SETTINGS. Approvals pinned first.
  dpo: [
    { key: "approvals", badge: 6, badgeLabel: "pending approvals" },
    { key: "escalations", badge: 3, badgeLabel: "awaiting ruling" },
    { key: "policy", badge: 2, badgeLabel: "drafts changes-requested" },
    { key: "dpia", badge: 5, badgeLabel: "DPIAs in progress" },
    { key: "evidence" },
    { key: "audit" },
    { key: "risk-reports", badge: 4, badgeLabel: "open findings" },
    { key: "data-map" },
    { key: "data-protection" },
    { key: "consent" },
    { key: "rights-requests" },
    { key: "grievances" },
    { key: "grievance-tasks", badge: 1, badgeLabel: "ruling requested" },
    { key: "breach", badge: 1, badgeLabel: "72h clock (when live)" },
    { key: "vendor-risk" },
    { key: "settings" },
  ],
  // 3 CISO — OPERATE → CONFIGURE → GOVERN → SETTINGS. Breach pinned first.
  ciso: [
    { key: "breach", badge: 2, badgeLabel: "open incidents" },
    { key: "vendor-risk", badge: 3, badgeLabel: "security sections assigned" },
    { key: "access" },
    { key: "data-map" },
    { key: "data-protection", badge: 2, badgeLabel: "exception requests" },
    { key: "approvals", badge: 3, badgeLabel: "pending approvals" },
    { key: "escalations" },
    { key: "policy" },
    { key: "dpia", badge: 1, badgeLabel: "sections assigned to me" },
    { key: "audit" },
    { key: "risk-reports" },
    { key: "settings" },
  ],
  // 4 Grievance Officer — OPERATE → GOVERN → SETTINGS. Grievances pinned first.
  grievance_officer: [
    { key: "grievances", badge: 5, badgeLabel: "cases at risk (≤15 days)" },
    { key: "rights-requests" },
    { key: "escalations", badge: 2, badgeLabel: "my open escalations" },
    { key: "evidence", badge: 1, badgeLabel: "awaiting Admin" },
    { key: "audit" },
    { key: "risk-reports" },
    { key: "settings" },
  ],
  // 5 Legal / Procurement — OPERATE → GOVERN → CONFIGURE → SETTINGS. Vendor Risk first.
  legal: [
    { key: "vendor-risk", badge: 4, badgeLabel: "contracts expiring ≤30d" },
    { key: "breach" },
    { key: "escalations", badge: 2, badgeLabel: "routed to Legal" },
    { key: "audit" },
    { key: "risk-reports" },
    { key: "data-map" },
    { key: "settings" },
  ],
};

export const MACRO_ORDER_LABEL: Record<RoleKey, string> = {
  admin: "Operate first", dpo: "Govern first", ciso: "Operate first", grievance_officer: "Operate first", legal: "Operate first",
};

/** A role sees a sub-tab if its access ≠ "—". */
export function visibleSubs(m: Module, role: RoleKey): SubTab[] {
  return (m.subs ?? []).filter((s) => s.access[role] !== "—");
}
/** A role sees a module if it's a leaf with access, or has ≥1 visible sub. */
export function moduleVisible(m: Module, role: RoleKey): boolean {
  if (m.subs) return visibleSubs(m, role).length > 0;
  return (m.leafAccess?.[role] ?? "—") !== "—";
}
export function labelFor(m: Module, role: RoleKey): string {
  return m.labelByRole?.[role] ?? m.label;
}
/** The role's landing destination for a module (first visible sub, or the leaf). */
export function moduleHref(m: Module, role: RoleKey): string {
  if (m.subs) return visibleSubs(m, role)[0]?.href ?? "/home";
  return m.leafHref ?? "/home";
}
