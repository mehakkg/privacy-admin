/**
 * Reeve — "AI workforce" prototype fixtures. A compact rebuild of the agents
 * dashboard + incidents table (reference design by Ilias Miah). Pure data.
 * Self-contained surface under /reeve with its own shell and teal theme.
 */

export type Tone = "teal" | "green" | "amber" | "red" | "gray" | "blue" | "purple" | "pink";

/** ---- Sidebar ---- */
export interface ReeveNav { key: string; label: string; href: string; badge?: number }
export const REEVE_NAV: ReeveNav[] = [
  { key: "home", label: "Home", href: "/reeve/home" },
  { key: "approvals", label: "Approvals", href: "/reeve/approvals", badge: 3 },
  { key: "incidents", label: "Incidents", href: "/reeve/incidents", badge: 2 },
  { key: "tasks", label: "Tasks", href: "/reeve/tasks" },
  { key: "agents", label: "Agents", href: "/reeve/agents" },
  { key: "operations", label: "Operations", href: "/reeve/operations" },
  { key: "insights", label: "Insights", href: "/reeve/insights" },
  { key: "workflows", label: "Workflows", href: "/reeve/workflows" },
  { key: "control", label: "Control", href: "/reeve/control" },
];
export const REEVE_FOOT: ReeveNav[] = [
  { key: "help", label: "Help", href: "/reeve/help" },
  { key: "settings", label: "Settings", href: "/reeve/settings" },
];

/** ---- Agents (AI workforce) ---- */
export type AgentStatus = "Active" | "Needs attention";
export type WorkStatus = "Awaiting approval" | "Executing" | "Verified" | "Investigating";

export interface RecentWork { title: string; status: WorkStatus; time: string }
export interface Agent {
  key: string;
  name: string;
  icon: "ops" | "sales" | "support" | "finance";
  tone: Tone;
  status: AgentStatus;
  role: string;
  supervisor: string;
  now: string;
  nowTasks: string;
  tasks: number;
  success: number;        // %
  neededHelp: number;     // %
  neededHelpHot?: boolean;
  saved: string;          // hours label
  spark: number[];
  autonomy: { act: number; ask: number; suggest: number };
  recent: RecentWork[];
}

export const AGENTS: Agent[] = [
  {
    key: "atlas", name: "Atlas", icon: "ops", tone: "blue", status: "Active",
    role: "Operations agent", supervisor: "Maya Patel",
    now: "Waiting on APR 3121", nowTasks: "2 tasks running",
    tasks: 279, success: 91.8, neededHelp: 3.8, saved: "6.3h",
    spark: [4, 5, 4, 6, 5, 7, 9, 8, 10, 9],
    autonomy: { act: 6, ask: 3, suggest: 2 },
    recent: [
      { title: "Investigate delayed shipment #4821", status: "Awaiting approval", time: "09:31" },
      { title: "Restock 4 SKUs below threshold at Reno", status: "Executing", time: "08:58" },
    ],
  },
  {
    key: "nova", name: "Nova", icon: "sales", tone: "pink", status: "Active",
    role: "Sales agent", supervisor: "Marcus Reed",
    now: "Following up on the Orbit Systems renewal", nowTasks: "",
    tasks: 163, success: 86.3, neededHelp: 6.6, saved: "3.4h",
    spark: [3, 4, 3, 5, 6, 5, 7, 6, 8, 9],
    autonomy: { act: 3, ask: 5, suggest: 2 },
    recent: [
      { title: "Follow up on the Orbit Systems renewal", status: "Awaiting approval", time: "09:05" },
      { title: "Score 22 inbound leads from the webinar", status: "Verified", time: "08:10" },
    ],
  },
  {
    key: "mia", name: "Mia", icon: "support", tone: "purple", status: "Active",
    role: "Support agent", supervisor: "Daniel Brooks",
    now: "Triaging the Vertex Labs ticket spike", nowTasks: "",
    tasks: 400, success: 86.3, neededHelp: 2.6, saved: "6.2h",
    spark: [5, 4, 6, 5, 7, 6, 8, 7, 9, 8],
    autonomy: { act: 7, ask: 2, suggest: 1 },
    recent: [
      { title: "Triage the Vertex Labs ticket spike", status: "Investigating", time: "09:22" },
      { title: "Answer 14 new tickets from overnight", status: "Verified", time: "08:12" },
    ],
  },
  {
    key: "ledger", name: "Ledger", icon: "finance", tone: "amber", status: "Needs attention",
    role: "Finance agent", supervisor: "Sarah Chen",
    now: "Reconciling Shopify payouts", nowTasks: "312 of 480",
    tasks: 111, success: 75.5, neededHelp: 8.9, neededHelpHot: true, saved: "1.2h",
    spark: [6, 5, 7, 6, 5, 6, 5, 7, 6, 8],
    autonomy: { act: 4, ask: 4, suggest: 2 },
    recent: [
      { title: "Reconcile Shopify payouts for 13 October", status: "Executing", time: "09:38" },
      { title: "Flag unusual invoice INV 2291", status: "Awaiting approval", time: "08:44" },
    ],
  },
];

export const AGENT_SUMMARY = {
  agents: 4,
  tasks: "1,019",
  success: "94.7%",
  saved: "20.9h",
  neededPerson: "5.6%",
  alert: "Ledger needed help on 11.8% of tasks, above the 10% target. Sarah Chen is reviewing.",
};

/** ---- Incidents ---- */
export type Severity = "High" | "Medium" | "Low";
export type IncStatus = "Open" | "Monitoring" | "Resolved";
export interface Owner { name: string; kind: "person" | "agent"; tone: Tone }
export interface Incident {
  id: string;
  title: string;
  sub: string;
  severity: Severity;
  status: IncStatus;
  owners: Owner[];
  impact: string;
  started: string;
}

export const INCIDENTS: Incident[] = [
  { id: "INC 208", title: "Meridian Freight delays", sub: "Late shipments across 3 customers", severity: "High", status: "Open", owners: [{ name: "Maya", kind: "person", tone: "teal" }, { name: "Atlas", kind: "agent", tone: "blue" }], impact: "12 shipments · $186k in transit", started: "Today 09:24" },
  { id: "INC 209", title: "Vertex Labs ticket spike", sub: "23 tickets after the 2.4 release", severity: "High", status: "Open", owners: [{ name: "Daniel", kind: "person", tone: "teal" }, { name: "Mia", kind: "agent", tone: "purple" }], impact: "23 tickets · 1 VIP account", started: "Today 09:20" },
  { id: "INC 207", title: "Shopify payout sync is slow", sub: "Matching runs 3 times slower than usual", severity: "Medium", status: "Monitoring", owners: [{ name: "Sarah", kind: "person", tone: "teal" }, { name: "Ledger", kind: "agent", tone: "amber" }], impact: "480 payouts · no money at risk", started: "Today 07:15" },
  { id: "INC 206", title: "Carrier API timeouts", sub: "Meridian tracking API timing out", severity: "Medium", status: "Monitoring", owners: [{ name: "Ben", kind: "person", tone: "teal" }, { name: "Atlas", kind: "agent", tone: "blue" }], impact: "38 ETAs delayed · retrying", started: "Today 08:02" },
  { id: "INC 205", title: "Gmail sync paused", sub: "Token expired during a rotation", severity: "Low", status: "Resolved", owners: [{ name: "Ben", kind: "person", tone: "teal" }, { name: "Mia", kind: "agent", tone: "purple" }], impact: "Re-authorised · 0 data lost", started: "Today 06:40" },
  { id: "INC 204", title: "Duplicate refund attempts", sub: "Caught before any money moved", severity: "Low", status: "Resolved", owners: [{ name: "Daniel", kind: "person", tone: "teal" }, { name: "Mia", kind: "agent", tone: "purple" }], impact: "3 refunds · $0 at risk", started: "Yest 18:20" },
  { id: "INC 203", title: "Stock count mismatch at Reno", sub: "Cycle count and system disagreed on 3 SKUs", severity: "Medium", status: "Resolved", owners: [{ name: "Maya", kind: "person", tone: "teal" }, { name: "Atlas", kind: "agent", tone: "blue" }], impact: "3 SKUs · reconciled", started: "Yest 15:05" },
  { id: "INC 202", title: "Wrong tax on 4 invoices", sub: "Rate table out of date for Oregon", severity: "Medium", status: "Resolved", owners: [{ name: "Sarah", kind: "person", tone: "teal" }, { name: "Ledger", kind: "agent", tone: "amber" }], impact: "4 invoices · corrected", started: "Yest 13:40" },
  { id: "INC 201", title: "Webinar lead import failed", sub: "CSV column mapping changed upstream", severity: "Low", status: "Resolved", owners: [{ name: "Marcus", kind: "person", tone: "teal" }, { name: "Nova", kind: "agent", tone: "pink" }], impact: "212 leads · re-imported", started: "Yest 11:10" },
  { id: "INC 200", title: "Label printer offline at River", sub: "Driver crashed after 7 hours", severity: "Low", status: "Resolved", owners: [{ name: "Maya", kind: "person", tone: "teal" }, { name: "Atlas", kind: "agent", tone: "blue" }], impact: "1 station · restarted", started: "Yest 09:30" },
];

export const INCIDENT_SUMMARY = {
  openNow: 2, openSub: "both High · both have an owner",
  monitoring: 1, monitoringSub: "agents watching, no action needed",
  resolveMedian: "3h 10m", resolveSub: "median, last 30 days",
};

/** 8-week stacked bars: [high, medium, low]. */
export const INCIDENT_WEEKS: [number, number, number][] = [
  [2, 1, 1], [1, 2, 1], [2, 1, 0], [1, 1, 1], [0, 2, 1], [2, 1, 1], [1, 1, 2], [2, 1, 1],
];

export function tabCounts() {
  const open = INCIDENTS.filter((i) => i.status === "Open").length;
  const monitoring = INCIDENTS.filter((i) => i.status === "Monitoring").length;
  const resolved = INCIDENTS.filter((i) => i.status === "Resolved").length;
  return { open, monitoring, resolved, all: INCIDENTS.length };
}
