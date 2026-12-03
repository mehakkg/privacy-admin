/**
 * Grievance Officer portal fixtures (from "Grievance Officer — Issue Inventory &
 * Design Direction", 97pp). Recommended direction: W1 clock-first queue (SH1) +
 * W3 gated case (SH2 rules) + W4 "Needs you" default view. Every clock reads from
 * the DPO-published period (D1); completion is system-verified, never asserted (D5);
 * closure/denial/seal/appeal are gated with a DPO override as the only bypass (D4).
 *
 * Pure data — no engine/db imports. Fixtures: Meridian Financial Services.
 */

export const GO = { name: "Farah Siddiqui", role: "Grievance Officer" };
export const REVIEWER = { name: "Vikram Shah", role: "Grievance Officer" };
export const ADMIN = { name: "Ritu Nair", role: "Admin" };
export const DPO = { name: "Kavita Menon", role: "DPO" };
export const CISO = { name: "Arvind Rao", role: "CISO" };

/** SH5 — DPO-published response period (Rule 14(3), capped at 90). */
export const PUBLISHED_PERIOD = 30;
export const PERIOD_HISTORY = [
  { value: 30, effective: "1 Apr 2026", by: "Kavita Menon" },
  { value: 45, effective: "1 Jan 2026", by: "Kavita Menon" },
];
/** 2.2 — escalation thresholds (% of period). */
export const ESCALATION = { amber: 60, red: 80, amberDay: 18, redDay: 24 };

export type Tier = "red" | "amber" | "green";
export type CaseStatus = "New" | "Investigating" | "Waiting" | "Resolved" | "Denied" | "Closed" | "Sealed";
export type Channel = "Portal" | "Email" | "Phone" | "Branch" | "Letter";
export type Category = "Erasure" | "Correction" | "Consent withdrawal" | "Access" | "Other";
export type ThreeState = "Pending" | "Partially complete" | "Fully verified";
export type SavedView = "needs-you" | "all-open" | "waiting" | "drafts" | "closed";

export interface Holder { label: string; kind: "you" | "admin" | "dpo" | "complainant"; days?: number }

export interface CaseRow {
  id: string;
  complainant: string;
  identifier: string;
  category: Category;
  channel: Channel;
  status: CaseStatus;
  tier: Tier;
  daysLeft: number;        // negative = breached
  dayOf: number;           // day N of period
  holder: Holder;
  owner: string;
  received: string;        // display stamp
  views: SavedView[];
  breached?: boolean;
  draft?: boolean;
}

const you: Holder = { label: "You", kind: "you" };
const admin = (d: number): Holder => ({ label: `Waiting on Admin · ${d}d`, kind: "admin", days: d });
const dpo = (d: number): Holder => ({ label: `Waiting on DPO · ${d}d`, kind: "dpo", days: d });
const comp = (d: number): Holder => ({ label: `Waiting on complainant · ${d}d`, kind: "complainant", days: d });

export const CASES: CaseRow[] = [
  { id: "GRV-2026-0377", complainant: "Anjali Rao", identifier: "Customer 51233", category: "Consent withdrawal", channel: "Portal", status: "Investigating", tier: "red", daysLeft: 4, dayOf: 26, holder: you, owner: "Farah Siddiqui", received: "7 Nov 2026, 09:14", views: ["needs-you", "all-open"] },
  { id: "GRV-2026-0390", complainant: "Dev Menon", identifier: "Customer 66190", category: "Erasure", channel: "Phone", status: "Waiting", tier: "red", daysLeft: 5, dayOf: 25, holder: admin(12), owner: "Farah Siddiqui", received: "8 Nov 2026, 11:40", views: ["all-open", "waiting"] },
  { id: "GRV-2026-0412", complainant: "Rahul Desai", identifier: "Customer 88421", category: "Erasure", channel: "Portal", status: "Investigating", tier: "amber", daysLeft: 11, dayOf: 19, holder: you, owner: "Farah Siddiqui", received: "2 Dec 2026, 14:32", views: ["needs-you", "all-open"] },
  { id: "GRV-2026-0404", complainant: "Sana Khan", identifier: "Customer 73campaign", category: "Correction", channel: "Email", status: "New", tier: "amber", daysLeft: 12, dayOf: 18, holder: you, owner: "Farah Siddiqui", received: "10 Nov 2026, 16:02", views: ["needs-you", "all-open"] },
  { id: "GRV-2026-0351", complainant: "Imran Qureshi", identifier: "Customer 40881", category: "Access", channel: "Branch", status: "Waiting", tier: "red", daysLeft: -2, dayOf: 32, holder: dpo(3), owner: "Farah Siddiqui", received: "1 Nov 2026, 10:05", views: ["all-open", "waiting"], breached: true },
  { id: "GRV-2026-0418", complainant: "Meera Iyer", identifier: "Customer 90210", category: "Erasure", channel: "Portal", status: "Investigating", tier: "green", daysLeft: 22, dayOf: 8, holder: you, owner: "Farah Siddiqui", received: "25 Nov 2026, 12:20", views: ["needs-you", "all-open"] },
  { id: "GRV-2026-0399", complainant: "Karan Bhatt", identifier: "Customer 55120", category: "Consent withdrawal", channel: "Portal", status: "Waiting", tier: "green", daysLeft: 20, dayOf: 10, holder: comp(2), owner: "Farah Siddiqui", received: "23 Nov 2026, 08:50", views: ["all-open", "waiting"] },
  { id: "GRV-2026-0362", complainant: "Nisha Pillai", identifier: "Customer 61002", category: "Correction", channel: "Phone", status: "Resolved", tier: "green", daysLeft: 15, dayOf: 15, holder: you, owner: "Farah Siddiqui", received: "18 Nov 2026, 13:10", views: ["all-open"] },
  { id: "GRV-2026-0311", complainant: "Meera Iyer", identifier: "Customer 90210", category: "Erasure", channel: "Portal", status: "Sealed", tier: "green", daysLeft: 0, dayOf: 21, holder: you, owner: "Farah Siddiqui", received: "21 Oct 2026, 09:00", views: ["closed"] },
  { id: "GRV-2026-0298", complainant: "Tara Nair", identifier: "Customer 33019", category: "Access", channel: "Email", status: "Closed", tier: "green", daysLeft: 0, dayOf: 9, holder: you, owner: "Farah Siddiqui", received: "14 Oct 2026, 15:30", views: ["closed"] },
  // Draft intake (1.4) — email-parsed, awaiting confirmation
  { id: "DRAFT-5521", complainant: "Priya Shah (parsed)", identifier: "priya@example.com", category: "Other", channel: "Email", status: "New", tier: "amber", daysLeft: 14, dayOf: 16, holder: you, owner: "—", received: "11 Nov 2026, 07:22", views: ["drafts"], draft: true },
];

/** SH1 KPI cards. */
export function kpis() {
  const open = CASES.filter((c) => !["Closed", "Sealed"].includes(c.status) && !c.draft);
  return {
    atRisk: open.filter((c) => c.tier === "red" && !c.breached).length,
    waiting: open.filter((c) => c.holder.kind !== "you").length,
    breached: open.filter((c) => c.breached).length,
    dueThisWeek: open.filter((c) => c.daysLeft >= 0 && c.daysLeft <= 7).length,
  };
}

export const VIEW_LABEL: Record<SavedView, string> = {
  "needs-you": "Needs you", "all-open": "All open", "waiting": "Waiting on others", "drafts": "Drafts", "closed": "Closed",
};

/* ------------------------------------------------------------------ */
/* SH2 — the rich case (GRV-2026-0412, Rahul Desai, Erasure)           */
/* ------------------------------------------------------------------ */

export type PackState = "done" | "gap" | "na";
export interface PackItem { label: string; state: PackState; note?: string; tab: string }

export interface TimelineEvent { t: string; who: string; what: string; type: "system" | "action" | "escalation" | "delivery" }
export interface EvidenceItem { label: string; source: string; stamp: string }
export interface SystemRow { name: string; state: ThreeState; detail: string }
export interface AuditRow { t: string; actor: string; event: string }

export const CASE = {
  id: "GRV-2026-0412",
  complainant: "Rahul Desai",
  identifier: "Customer 88421",
  category: "Erasure" as Category,
  channel: "Portal" as Channel,
  received: "2 Dec 2026, 14:32",
  receivedNote: "system-stamped",
  deadline: "1 Jan 2027",
  periodDays: PUBLISHED_PERIOD,
  dayOf: 19,
  daysLeft: 11,
  tier: "amber" as Tier,
  status: "Investigating" as CaseStatus,
  holder: you,
  linkedRequest: "REQ-2026-1187 · Erasure · Denied 2 Dec",
  nextAction: { label: "Record verdict", hint: "Standing confirmed — record the verdict to proceed" },

  standing: { decided: true, verdict: "In scope", basis: "Consent withdrawal — S.6(4)", by: "Farah Siddiqui", on: "3 Dec" },

  verdict: { recorded: false, suggested: "Valid", ground: "S.6(4) — withdrawal of consent", },

  // 3.4 remedy task + per-system checklist
  task: {
    title: "Suppress Rahul Desai in marketing platform and erase across systems",
    assignee: "Ritu Nair", due: "5 Dec", rollup: "Partially complete" as ThreeState,
    systems: [
      { name: "CRM (Core Banking)", state: "Fully verified", detail: "API confirmation · 3 Dec 14:20" },
      { name: "Marketing platform (ShopEase)", state: "Fully verified", detail: "Suppressed + re-synced · 3 Dec 15:01" },
      { name: "Data warehouse", state: "Fully verified", detail: "Purge confirmed · 3 Dec 16:40" },
      { name: "Archive", state: "Partially complete", detail: "Archive job failed, retrying" },
      { name: "Processor: ShopEase Platform", state: "Pending", detail: "Instruction sent 3 Dec — awaiting evidence" },
    ] as SystemRow[],
  },

  evidence: [
    { label: "Consent withdrawn — Marketing communications", source: "Consent record", stamp: "14 Nov 2026" },
    { label: "Outbound call logged — Marketing platform", source: "Audit · Marketing platform", stamp: "25 Nov 2026" },
    { label: "CRM deletion receipt", source: "Admin task EVD · API", stamp: "3 Dec 2026 14:20" },
  ] as EvidenceItem[],

  pack: [
    { label: "Receipt stamp", state: "done", tab: "Overview" },
    { label: "Acknowledgment delivered", state: "done", tab: "Timeline" },
    { label: "Standing check", state: "done", tab: "Overview" },
    { label: "Verdict and reason", state: "gap", note: "Not yet recorded", tab: "Overview" },
    { label: "Evidence", state: "done", tab: "Evidence" },
    { label: "DPO ruling", state: "na", note: "No conflict — not required", tab: "Responses" },
    { label: "Response", state: "gap", note: "Not drafted", tab: "Responses" },
    { label: "Delivery receipt", state: "gap", note: "Pending response", tab: "Responses" },
  ] as PackItem[],

  timeline: [
    { t: "2 Dec 14:32", who: "System", what: "Grievance received — legal clock started (period 30 days)", type: "system" },
    { t: "2 Dec 14:32", who: "System", what: "Acknowledgment auto-sent to Rahul Desai · GRV-2026-0412", type: "delivery" },
    { t: "2 Dec 14:40", who: "System", what: "Auto-assigned to Farah Siddiqui (by category)", type: "system" },
    { t: "3 Dec 09:15", who: "Farah Siddiqui", what: "Standing check — In scope · Consent withdrawal (S.6(4))", type: "action" },
    { t: "3 Dec 10:05", who: "Farah Siddiqui", what: "Raised execution task to Ritu Nair · due 5 Dec", type: "action" },
    { t: "3 Dec 15:01", who: "System", what: "Marketing platform deletion verified by API receipt", type: "delivery" },
  ] as TimelineEvent[],

  audit: [
    { t: "2 Dec 14:32", actor: "System", event: "case.created · receipt stamped" },
    { t: "3 Dec 09:15", actor: "Farah Siddiqui", event: "standing.recorded = in_scope" },
    { t: "3 Dec 10:05", actor: "Farah Siddiqui", event: "task.raised type=execution assignee=admin" },
    { t: "3 Dec 15:01", actor: "System", event: "system.verified name=marketing_platform" },
  ] as AuditRow[],
};

/** 3.5 close checklist (gated). */
export function closeChecklist() {
  const allVerified = CASE.task.systems.every((s) => s.state === "Fully verified");
  return [
    { label: "Verdict recorded with reason", met: CASE.verdict.recorded, fix: "Overview · Verdict" },
    { label: "Corrective action linked to a completed task", met: true, fix: "Tasks" },
    { label: "All systems Fully verified", met: allVerified, fix: "Tasks · Remedy progress" },
    { label: "Response drafted", met: false, fix: "Responses · Denial composer" },
  ];
}

/* ------------------------------------------------------------------ */
/* Appeals (S5), Board packs (S6), Reporting (S7)                      */
/* ------------------------------------------------------------------ */

export interface Appeal { id: string; of: string; complainant: string; reason: string; daysLeft: number; tier: Tier; reviewer: string; blocked?: string; status: "Assigned" | "In review" | "Awaiting evidence" | "Decided" }
export const APPEALS: Appeal[] = [
  { id: "GRV-2026-0455", of: "GRV-2026-0311", complainant: "Meera Iyer", reason: "Account was a savings account; no loan on record.", daysLeft: 21, tier: "green", reviewer: "Vikram Shah", blocked: "Farah Siddiqui made the original decision — view only", status: "In review" },
  { id: "GRV-2026-0448", of: "GRV-2026-0298", complainant: "Tara Nair", reason: "Not all records were exported.", daysLeft: 9, tier: "amber", reviewer: "Vikram Shah", status: "Awaiting evidence" },
];

export const SEALED_PACKS = [
  { id: "GRV-2026-0311", complainant: "Meera Iyer", outcome: "Denied (final)", sealed: "18 Dec 2026, 11:20", hash: "a3f9…c21", items: 8, amendments: 0 },
  { id: "GRV-2026-0298", complainant: "Tara Nair", outcome: "Resolved", sealed: "2 Nov 2026, 16:40", hash: "7b12…9ef", items: 7, amendments: 1 },
];

export const REPORT = {
  period: "Oct–Dec 2026",
  stats: [
    { label: "grievances", value: "64" },
    { label: "closed within period", value: "58", sub: "91%" },
    { label: "median days", value: "11" },
    { label: "breaches", value: "2", tone: "red" },
  ],
  outcomes: [
    { label: "Valid", value: 31, tone: "green" },
    { label: "Partly valid", value: 14, tone: "blue" },
    { label: "Not legally valid", value: 11, tone: "amber" },
    { label: "Out of scope", value: 8, tone: "gray" },
  ],
  categories: [
    { label: "Consent withdrawal", value: 22 },
    { label: "Erasure", value: 18 },
    { label: "Correction", value: 13 },
    { label: "Access", value: 8 },
    { label: "Other", value: 3 },
  ],
  uncategorised: 3,
};

export const CLUSTERS = [
  { id: "CL-1", cases: 11, title: "Marketing contact after consent withdrawal", system: "Marketing platform", period: "Oct–Dec", samples: ["GRV-2026-0377", "GRV-2026-0399", "GRV-2026-0412"], findingOpen: false },
  { id: "CL-2", cases: 4, title: "Slow erasure in archive tier", system: "Archive", period: "Oct–Dec", samples: ["GRV-2026-0390", "GRV-2026-0412"], findingOpen: true },
];

/* ------------------------------------------------------------------ */
/* SH4 — Admin/DPO "Grievance tasks" inbox                             */
/* ------------------------------------------------------------------ */
export type TaskType = "Fact-check" | "Evidence" | "Execution" | "Ruling";
export type TaskStatus = "New" | "In progress" | "Partially complete" | "Overdue" | "Complete" | "Escalated";
export interface InboxTask {
  id: string; caseId: string; type: TaskType; question: string; due: string;
  status: TaskStatus; assigneeRole: "Admin" | "DPO"; systems?: SystemRow[];
}
export const INBOX_TASKS: InboxTask[] = [
  { id: "GT-7781", caseId: "GRV-2026-0412", type: "Execution", question: "Suppress Rahul Desai in marketing platform and erase across all systems.", due: "5 Dec", status: "Partially complete", assigneeRole: "Admin",
    systems: [
      { name: "CRM", state: "Fully verified", detail: "API confirmation" },
      { name: "Data warehouse", state: "Fully verified", detail: "Purge confirmed" },
      { name: "Archive", state: "Partially complete", detail: "Archive job failed, retrying" },
      { name: "Processor: ShopEase Platform", state: "Pending", detail: "Awaiting evidence" },
    ] },
  { id: "GT-7774", caseId: "GRV-2026-0390", type: "Evidence", question: "Show when marketing sharing stopped for customer 66190.", due: "6 Dec", status: "New", assigneeRole: "Admin" },
  { id: "GT-7769", caseId: "GRV-2026-0377", type: "Fact-check", question: "Confirm consent-withdrawal timestamp for customer 51233.", due: "4 Dec", status: "Overdue", assigneeRole: "Admin" },
  { id: "GT-7760", caseId: "GRV-2026-0351", type: "Ruling", question: "Erasure vs 7-year lending retention — rule by data category.", due: "7 Dec", status: "Escalated", assigneeRole: "DPO" },
];

/* 4.1 — DPO conflict ruling */
export const RULING = {
  caseId: "GRV-2026-0351", complainant: "Imran Qureshi", dayOf: 9, periodDays: 30,
  adminNote: "Home loan closed 2024; lending regulation requires 7-year retention.",
  request: "Erase all personal data — customer 40881",
  rows: [
    { category: "Loan records", decision: "Retain" as "Retain" | "Erase", reason: "" },
    { category: "Marketing profile", decision: "Erase" as "Retain" | "Erase", reason: "" },
    { category: "App analytics", decision: "Erase" as "Retain" | "Erase", reason: "" },
  ],
};

/* Data Principal portal — 1.2 the DP's own grievances */
export const DP_GRIEVANCES = [
  { id: "GRV-2026-0412", category: "Erasure", status: "Under review" as "Received" | "Under review" | "Responded", received: "2 Dec 2026, 14:32", due: "1 Jan 2027", step: 1, canAppeal: false },
  { id: "GRV-2026-0311", category: "Erasure", status: "Responded" as "Received" | "Under review" | "Responded", received: "21 Oct 2026, 09:00", due: "20 Nov 2026", step: 2, canAppeal: true, outcome: "Denied — loan records retained (S.12(3))" },
];
export const DP_DENIED_REQUEST = { id: "REQ-2026-1187", type: "Erasure", denied: "2 Dec 2026", reason: "Some records are under a statutory retention duty." };

/* 2.1 — Alerts */
export interface Alert { id: string; severity: "red" | "amber" | "blue"; text: string; caseId: string; unread: boolean; breach?: boolean }
export const ALERTS: Alert[] = [
  { id: "a1", severity: "red", text: "GRV-2026-0351 passed its 30-day deadline", caseId: "GRV-2026-0351", unread: true, breach: true },
  { id: "a2", severity: "red", text: "GRV-2026-0377 reached red · 4 days left", caseId: "GRV-2026-0377", unread: true },
  { id: "a3", severity: "amber", text: "Auto-escalated to Kavita Menon · day 18 of 30", caseId: "GRV-2026-0404", unread: true },
  { id: "a4", severity: "amber", text: "Admin task overdue · GRV-2026-0390", caseId: "GRV-2026-0390", unread: false },
];

/* 3.2 — Principal history (SH2 side panel) */
export const PRINCIPAL_HISTORY = [
  { t: "14 Nov 2026", type: "Consents", what: "Consent withdrawn — Marketing communications" },
  { t: "25 Nov 2026", type: "Audit", what: "Outbound call logged — Marketing platform" },
  { t: "28 Nov 2026", type: "Requests", what: "Erasure request REQ-2026-1187 submitted" },
  { t: "2 Dec 2026", type: "Processors", what: "Deletion instruction sent — ShopEase Platform" },
];

export type FindingStatus = "Raised" | "Accepted" | "Rejected" | "Fixed" | "Verified";
export interface Finding { id: string; title: string; status: FindingStatus; owner: string; cases: number; recommendation: string; repeats?: string }
export const FINDINGS: Finding[] = [
  { id: "F-204", title: "Consent-withdrawal sync to marketing platform", status: "Accepted", owner: "Arvind Rao (CISO)", cases: 11, recommendation: "Fix consent-withdrawal sync to the marketing platform", repeats: "2 cases since 15 Jan" },
  { id: "F-198", title: "Archive erasure latency", status: "Raised", owner: "—", cases: 4, recommendation: "Add archive purge to the erasure execution checklist" },
  { id: "F-187", title: "Branch intake missing receipt time", status: "Verified", owner: "Ritu Nair (Admin)", cases: 6, recommendation: "Capture staff-entered received time at branches", repeats: "0 cases since fix" },
];
