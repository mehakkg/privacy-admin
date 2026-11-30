/**
 * Per-role dashboard fixtures (DPDP_Left_Nav_by_Role_v2.xlsx — each role sheet's
 * "Home" line). Pure data so the server dashboard can render it. Every role's
 * home answers "what needs me now", with role-specific KPIs, an action inbox
 * (newest statutory deadline first) and one or two side panels.
 */
import type { RoleKey } from "@/lib/rolenav/ia";

export type Tone = "red" | "yellow" | "green" | "blue" | "gray";

export interface Kpi { label: string; value: string; tone?: Tone; sub?: string }
export interface InboxItem {
  title: string; sub: string; lane: string; laneTone: Tone;
  sla: string; slaTone: "red" | "yellow" | "muted"; href: string; cta: string;
}
export interface PanelRow { label: string; meta: string; tone?: Tone }
export interface Panel {
  title: string;
  kind: "list" | "score";
  rows?: PanelRow[];
  score?: { value: string; delta: string; deltaTone: Tone; factors: PanelRow[] };
}
export interface RoleDash {
  home: string;
  kpis: Kpi[];
  inboxTitle: string;
  inbox: InboxItem[];
  panels: Panel[];
}

export const ROLE_DASH: Record<RoleKey, RoleDash> = {
  // 1 Admin — "Needs your action"
  admin: {
    home: "Needs your action — overdue requests, partial deletions, new PII detections, pending DPO approvals and expiring DPAs.",
    kpis: [
      { label: "Open requests", value: "7", tone: "red", sub: "2 breaching < 24h" },
      { label: "Partial deletions", value: "2", tone: "yellow", sub: "awaiting processor" },
      { label: "New PII detections", value: "5", tone: "blue", sub: "from last scan" },
      { label: "Pending DPO approvals", value: "1", tone: "yellow", sub: "notice POL-208" },
      { label: "Expiring DPAs", value: "3", tone: "gray", sub: "≤ 30 days" },
    ],
    inboxTitle: "Needs your action",
    inbox: [
      { title: "Execute erasure across systems", sub: "REQ-1042 · Rahul Kapoor · Customer 88421", lane: "Rights request", laneTone: "red", sla: "18h 24m", slaTone: "red", href: "/cases/REQ-1042", cta: "Open case" },
      { title: "Resend deletion to processor", sub: "REQ-1031 · Kestrel — partial purge pending", lane: "Deletion", laneTone: "yellow", sla: "1d 4h", slaTone: "yellow", href: "/requests/deletion-instructions", cta: "Open" },
      { title: "Triage 5 new PII detections", sub: "Discovery scan · 27 Nov · unclassified fields", lane: "Data map", laneTone: "blue", sla: "2d", slaTone: "muted", href: "/data-map/inventory", cta: "Review" },
      { title: "Publish approved privacy notice", sub: "POL-208 · Mobile banking · EN + 3 languages", lane: "Consent", laneTone: "yellow", sla: "1d 6h", slaTone: "yellow", href: "/consent/notices", cta: "Publish" },
    ],
    panels: [
      { title: "Waiting on others", kind: "list", rows: [
        { label: "Notice POL-208 — DPO approval", meta: "Kavita Menon · 1d", tone: "yellow" },
        { label: "Masking exception — CISO ruling", meta: "Arvind Rao · 2d", tone: "yellow" },
        { label: "DPA renewal — Legal review", meta: "Neha Kapoor · 3d", tone: "gray" },
      ] },
      { title: "Connectors", kind: "list", rows: [
        { label: "CloudArchive API", meta: "Unhealthy · token expired", tone: "red" },
        { label: "Core Banking (CRM)", meta: "Healthy", tone: "green" },
        { label: "Marketing platform", meta: "Healthy", tone: "green" },
      ] },
    ],
  },

  // 2 DPO — approvals · escalations · DPIAs · compliance trend · 72h clock
  dpo: {
    home: "Approvals waiting, escalations to rule, DPIAs due, compliance-score trend and the 72h breach clock.",
    kpis: [
      { label: "Pending approvals", value: "6", tone: "yellow", sub: "oldest 2d" },
      { label: "Escalations to rule", value: "3", tone: "red", sub: "1 breaching" },
      { label: "DPIAs in progress", value: "5", tone: "blue", sub: "2 due this week" },
      { label: "Compliance score", value: "82%", tone: "green", sub: "+3 vs last month" },
      { label: "72h breach clock", value: "Idle", tone: "gray", sub: "no active breach" },
    ],
    inboxTitle: "Decisions waiting on you",
    inbox: [
      { title: "Approve erasure workflow v4", sub: "WF-DR-01 · submitted by Ritu Nair", lane: "Approval", laneTone: "blue", sla: "2d", slaTone: "yellow", href: "/approvals", cta: "Review" },
      { title: "Rule on masking exception", sub: "ESC-114 · marketing analytics scope", lane: "Escalation", laneTone: "red", sla: "6h", slaTone: "red", href: "/escalations", cta: "Rule" },
      { title: "Sign off DPIA", sub: "DPIA-32 · new lending risk model", lane: "DPIA", laneTone: "yellow", sla: "1d", slaTone: "yellow", href: "/module/dpia", cta: "Open" },
      { title: "Approve sub-processor", sub: "Kestrel → CloudArchive Ltd", lane: "Approval", laneTone: "blue", sla: "1d", slaTone: "muted", href: "/approvals", cta: "Review" },
    ],
    panels: [
      { title: "Compliance score", kind: "score", score: { value: "82%", delta: "+3 pts", deltaTone: "green", factors: [
        { label: "Consent coverage", meta: "91%", tone: "green" },
        { label: "ROPA completeness", meta: "78%", tone: "yellow" },
        { label: "Breach readiness", meta: "70%", tone: "yellow" },
      ] } },
      { title: "DPIAs due", kind: "list", rows: [
        { label: "DPIA-32 · Lending risk model", meta: "Due 29 Nov", tone: "red" },
        { label: "DPIA-29 · Marketing enrichment", meta: "Due 2 Dec", tone: "yellow" },
        { label: "DPIA-27 · Vendor onboarding", meta: "Due 9 Dec", tone: "gray" },
      ] },
    ],
  },

  // 3 CISO — incidents by severity · 72h timer · integration approvals · rule exceptions · processor findings
  ciso: {
    home: "Open incidents by severity, the 72h hand-off timer, integration approvals, rule-exception requests and processor security findings.",
    kpis: [
      { label: "Open incidents", value: "2", tone: "red", sub: "1 critical" },
      { label: "72h hand-off", value: "41h", tone: "yellow", sub: "left on INC-2207" },
      { label: "Integration approvals", value: "3", tone: "yellow", sub: "awaiting you" },
      { label: "Rule exceptions", value: "2", tone: "yellow", sub: "to adjudicate" },
      { label: "Processor findings", value: "4", tone: "blue", sub: "open security gaps" },
    ],
    inboxTitle: "Incident & control actions",
    inbox: [
      { title: "Contain incident & map impact", sub: "INC-2207 · card-data exposure · Critical", lane: "Breach", laneTone: "red", sla: "41h", slaTone: "red", href: "/breach/incidents", cta: "Open" },
      { title: "Approve DLP connector", sub: "CloudArchive API · scope: archive buckets", lane: "Approval", laneTone: "blue", sla: "1d", slaTone: "yellow", href: "/approvals", cta: "Review" },
      { title: "Adjudicate rule exception", sub: "DF-02 · marketing masking relaxation", lane: "Protection", laneTone: "yellow", sla: "8h", slaTone: "yellow", href: "/data-protection/rules", cta: "Decide" },
      { title: "Complete security section", sub: "Kestrel assessment · posture review", lane: "Vendor", laneTone: "gray", sla: "2d", slaTone: "muted", href: "/vendor-risk/assessments", cta: "Fill" },
    ],
    panels: [
      { title: "Incidents by severity", kind: "list", rows: [
        { label: "Critical", meta: "1 · INC-2207", tone: "red" },
        { label: "High", meta: "1 · INC-2203", tone: "yellow" },
        { label: "Medium / Low", meta: "0", tone: "gray" },
      ] },
      { title: "Processor security findings", kind: "list", rows: [
        { label: "Kestrel — MFA not enforced", meta: "High", tone: "red" },
        { label: "Nimbus — logs < 90d", meta: "Medium", tone: "yellow" },
        { label: "CloudArchive — region unset", meta: "Medium", tone: "yellow" },
      ] },
    ],
  },

  // 4 Grievance Officer — cases by days-to-90 · stalled · appeals · board escalations
  grievance_officer: {
    home: "Cases by days-to-90, stalled cases awaiting another team, open appeals and pending Board escalations.",
    kpis: [
      { label: "Open cases", value: "11", tone: "blue", sub: "across all lanes" },
      { label: "At risk ≤ 15 days", value: "5", tone: "red", sub: "deadline proximity" },
      { label: "Stalled", value: "2", tone: "yellow", sub: "awaiting another team" },
      { label: "Appeals open", value: "1", tone: "yellow", sub: "fresh reviewer" },
      { label: "Board escalations", value: "1", tone: "gray", sub: "to compile" },
    ],
    inboxTitle: "Cases closest to the 90-day deadline",
    inbox: [
      { title: "Resolve grievance", sub: "GR-1019 · Aditya Shah · denial-driven", lane: "Grievance", laneTone: "red", sla: "6d", slaTone: "red", href: "/cases", cta: "Open" },
      { title: "Chase Admin for audit evidence", sub: "EVD-093 · stalled 2 days", lane: "Evidence", laneTone: "yellow", sla: "stalled", slaTone: "yellow", href: "/audit-trail/evidence", cta: "Chase" },
      { title: "Draft appeal response", sub: "GR-1004 · cite legal ground", lane: "Appeal", laneTone: "blue", sla: "9d", slaTone: "muted", href: "/module/grievances/appeals", cta: "Draft" },
      { title: "Compile Board escalation", sub: "GR-0990 · completeness check", lane: "Board", laneTone: "gray", sla: "12d", slaTone: "muted", href: "/module/grievances/board-escalations", cta: "Compile" },
    ],
    panels: [
      { title: "Stalled — waiting on another team", kind: "list", rows: [
        { label: "GR-1012 · awaiting Admin evidence", meta: "2 days", tone: "yellow" },
        { label: "GR-1007 · awaiting DPO ruling", meta: "1 day", tone: "yellow" },
      ] },
      { title: "Appeals", kind: "list", rows: [
        { label: "GR-1004 · correction denial", meta: "Open · 9d to decide", tone: "blue" },
      ] },
    ],
  },

  // 5 Legal / Procurement — DPAs expiring · vendors missing SLA · non-compliance flags · assessments to review
  legal: {
    home: "DPAs expiring, vendors missing an SLA, non-compliance flags and assessments awaiting your review.",
    kpis: [
      { label: "DPAs expiring ≤ 30d", value: "4", tone: "red", sub: "1 this week" },
      { label: "Vendors missing SLA", value: "3", tone: "yellow", sub: "no SLA on file" },
      { label: "Non-compliance flags", value: "2", tone: "red", sub: "post-incident" },
      { label: "Assessments to review", value: "5", tone: "yellow", sub: "questionnaires" },
      { label: "Active vendors", value: "48", tone: "gray", sub: "in register" },
    ],
    inboxTitle: "Vendor actions",
    inbox: [
      { title: "Renew DPA before expiry", sub: "Kestrel Data Services · expires in 8 days", lane: "Contract", laneTone: "red", sla: "8d", slaTone: "red", href: "/module/vendor-risk/contracts-dpas", cta: "Open" },
      { title: "Finalise vendor assessment", sub: "Nimbus Analytics · questionnaire complete", lane: "Assessment", laneTone: "yellow", sla: "2d", slaTone: "yellow", href: "/vendor-risk/assessments", cta: "Review" },
      { title: "Flag vendor non-compliance", sub: "Post-incident · processor-side breach", lane: "Breach", laneTone: "red", sla: "1d", slaTone: "yellow", href: "/breach/incidents", cta: "Flag" },
      { title: "Review sub-processor DPA", sub: "CloudArchive Ltd · onward transfer", lane: "Disclosure", laneTone: "blue", sla: "3d", slaTone: "muted", href: "/vendor-risk/sub-processor-disclosures", cta: "Open" },
    ],
    panels: [
      { title: "Contracts expiring", kind: "list", rows: [
        { label: "Kestrel Data Services", meta: "8 days", tone: "red" },
        { label: "Nimbus Analytics", meta: "19 days", tone: "yellow" },
        { label: "Vertex Payments", meta: "27 days", tone: "yellow" },
      ] },
      { title: "Non-compliance flags", kind: "list", rows: [
        { label: "Kestrel — breach notification late", meta: "Open", tone: "red" },
        { label: "Nimbus — missing SLA clause", meta: "Open", tone: "yellow" },
      ] },
    ],
  },
};
