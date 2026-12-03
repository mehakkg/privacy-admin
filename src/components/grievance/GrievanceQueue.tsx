"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, Plus, X, Clock, ArrowRight } from "lucide-react";
import { CASES, kpis, VIEW_LABEL, PUBLISHED_PERIOD, GO, type SavedView, type CaseRow, type Tier } from "@/lib/grievance/data";

const tierClass: Record<Tier, string> = { red: "red", amber: "amber", green: "green" };
const statusTone: Record<string, string> = {
  New: "blue", Investigating: "blue", Waiting: "yellow", Resolved: "green", Denied: "red", Closed: "gray", Sealed: "gray",
};

export function GrievanceQueue() {
  const router = useRouter();
  const [view, setView] = useState<SavedView>("needs-you");
  const [q, setQ] = useState("");
  const [kpiFilter, setKpiFilter] = useState<null | "red" | "waiting" | "breached" | "week">(null);
  const [cat, setCat] = useState("");
  const [logOpen, setLogOpen] = useState(false);
  const k = kpis();

  const rows = useMemo(() => {
    let r = CASES.filter((c) => c.views.includes(view));
    if (kpiFilter === "red") r = r.filter((c) => c.tier === "red" && !c.breached);
    if (kpiFilter === "waiting") r = r.filter((c) => c.holder.kind !== "you");
    if (kpiFilter === "breached") r = r.filter((c) => c.breached);
    if (kpiFilter === "week") r = r.filter((c) => c.daysLeft >= 0 && c.daysLeft <= 7);
    if (cat) r = r.filter((c) => c.category === cat);
    const ql = q.trim().toLowerCase();
    if (ql) r = r.filter((c) => (c.id + c.complainant + c.identifier).toLowerCase().includes(ql));
    return [...r].sort((a, b) => a.daysLeft - b.daysLeft);
  }, [view, kpiFilter, cat, q]);

  const open = (c: CaseRow) => !c.draft && router.push(`/grievances/${c.id}`);

  return (
    <div className="stack" style={{ gap: 16 }}>
      <div className="gr-head">
        <div className="stack" style={{ gap: 4 }}>
          <p className="dh-kicker">Operate · Grievances</p>
          <h1 className="inv-title" style={{ margin: 0 }}>Grievances <span className="gr-roletag">Grievance Officer</span></h1>
          <p className="cell-sub" style={{ margin: 0 }}>Every open grievance, ordered by how close it is to Meridian’s published {PUBLISHED_PERIOD}-day deadline, with who holds it now.</p>
        </div>
        <button className="btn primary" onClick={() => setLogOpen(true)}><Plus size={15} /> Log grievance</button>
      </div>

      {/* KPI cards */}
      <div className="gr-kpis">
        <button className={`gr-kpi red${kpiFilter === "red" ? " on" : ""}`} onClick={() => setKpiFilter(kpiFilter === "red" ? null : "red")}>
          <span className="gr-kpi-v">{k.atRisk}</span><span className="gr-kpi-l">At risk</span>
        </button>
        <button className={`gr-kpi yellow${kpiFilter === "waiting" ? " on" : ""}`} onClick={() => setKpiFilter(kpiFilter === "waiting" ? null : "waiting")}>
          <span className="gr-kpi-v">{k.waiting}</span><span className="gr-kpi-l">Waiting on others</span>
        </button>
        <button className={`gr-kpi red${kpiFilter === "breached" ? " on" : ""}`} onClick={() => setKpiFilter(kpiFilter === "breached" ? null : "breached")}>
          <span className="gr-kpi-v">{k.breached}</span><span className="gr-kpi-l">Breached</span>
        </button>
        <button className={`gr-kpi blue${kpiFilter === "week" ? " on" : ""}`} onClick={() => setKpiFilter(kpiFilter === "week" ? null : "week")}>
          <span className="gr-kpi-v">{k.dueThisWeek}</span><span className="gr-kpi-l">Due this week</span>
        </button>
      </div>

      {/* Saved-view tabs */}
      <div className="wf-tabs">
        {(["needs-you", "all-open", "waiting", "drafts", "closed"] as SavedView[]).map((v) => (
          <button key={v} className={view === v ? "on" : ""} onClick={() => { setView(v); setKpiFilter(null); }}>
            {VIEW_LABEL[v]} <span className="wf-count">{CASES.filter((c) => c.views.includes(v)).length}</span>
          </button>
        ))}
      </div>

      {/* Compact filter bar */}
      <div className="gr-filterbar">
        <span className="gr-search"><Search size={15} /><input placeholder="Search case ID, name or identifier…" value={q} onChange={(e) => setQ(e.target.value)} /></span>
        <select className="input sm" value={cat} onChange={(e) => setCat(e.target.value)} aria-label="Category">
          <option value="">All categories</option>
          {["Erasure", "Correction", "Consent withdrawal", "Access", "Other"].map((c) => <option key={c}>{c}</option>)}
        </select>
        {(kpiFilter || cat || q) && (
          <button className="gr-chip-clear" onClick={() => { setKpiFilter(null); setCat(""); setQ(""); }}><X size={12} /> Clear filters</button>
        )}
      </div>

      {/* Table */}
      <div className="inv-card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="inv-table gr-table">
          <thead><tr><th>Case ID</th><th>Complainant</th><th>Category</th><th>Holder</th><th>Days left</th><th>Owner</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {rows.map((c) => (
              <tr key={c.id} className={c.draft ? "" : "gr-row"} onClick={() => open(c)} role={c.draft ? undefined : "link"} tabIndex={c.draft ? undefined : 0} onKeyDown={(e) => { if (e.key === "Enter") open(c); }}>
                <td><span className="gr-id">{c.id}</span>{c.draft && <span className="pill blue" style={{ marginLeft: 6 }}>Draft</span>}</td>
                <td style={{ fontWeight: 600 }}>{c.complainant}<div className="cell-sub">{c.identifier}</div></td>
                <td className="cell-sub">{c.category}</td>
                <td><span className={`gr-holder ${c.holder.kind}`}>{c.holder.label}</span></td>
                <td>
                  <span className="gr-days" title={`Day ${c.dayOf} of ${PUBLISHED_PERIOD} · period set by DPO`}>
                    <i className={`gr-tier ${tierClass[c.tier]}`} />
                    {c.breached ? <span className="sev-critical">Breached · {Math.abs(c.daysLeft)}d over</span> : `${c.daysLeft} days left`}
                  </span>
                </td>
                <td className="cell-sub">{c.owner}</td>
                <td><span className={`pill ${statusTone[c.status]}`}>{c.status}</span></td>
                <td style={{ textAlign: "right" }}>{!c.draft && <span className="gr-open"><ArrowRight size={14} /></span>}</td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={8} className="cell-sub" style={{ textAlign: "center", padding: 28 }}>No cases in this view.</td></tr>}
          </tbody>
        </table>
      </div>

      {logOpen && <LogGrievanceModal onClose={() => setLogOpen(false)} />}
    </div>
  );
}

/** 1.3 — Log grievance (staff multi-channel intake). */
function LogGrievanceModal({ onClose }: { onClose: () => void }) {
  const [channel, setChannel] = useState("Branch");
  return (
    <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal std-modal" role="dialog" aria-modal="true" style={{ width: 640, maxWidth: "94vw" }}>
        <div className="std-modal-head"><h3 style={{ margin: 0 }}>Log grievance</h3><button className="icon-btn" onClick={onClose}><X size={16} /></button></div>
        <div className="std-modal-body stack" style={{ gap: 12 }}>
          <div className="gr-field"><span className="gr-lab">Channel</span>
            <div className="gr-seg">{["Branch", "Phone", "Email", "Letter"].map((c) => <button key={c} className={channel === c ? "on" : ""} onClick={() => setChannel(c)}>{c}</button>)}</div>
          </div>
          <div className="grid-2" style={{ gap: 12 }}>
            <label className="gr-field"><span className="gr-lab">Received at</span><input className="input" defaultValue="2 Dec 2026, 15:10, Andheri branch" /></label>
            <label className="gr-field"><span className="gr-lab">Complainant lookup</span><input className="input" placeholder="Customer ID, mobile or email" /></label>
          </div>
          <div className="grid-2" style={{ gap: 12 }}>
            <label className="gr-field"><span className="gr-lab">Category</span><select className="input"><option>Erasure</option><option>Correction</option><option>Consent withdrawal</option><option>Access</option><option>Other</option></select></label>
            <label className="gr-field"><span className="gr-lab">Affected system</span><select className="input"><option>Marketing platform</option><option>CRM</option><option>Data warehouse</option><option>Archive</option></select></label>
          </div>
          <label className="gr-field"><span className="gr-lab">Description</span><textarea className="input" rows={3} placeholder="What the customer is complaining about" /></label>
          <p className="cm-impact"><Clock size={13} /> Logged by Priya Shah · entry time stamped by system. Receipt time drives the {PUBLISHED_PERIOD}-day clock.</p>
        </div>
        <div className="std-modal-foot"><button className="btn" onClick={onClose}>Cancel</button><button className="btn primary" onClick={onClose}>Log grievance</button></div>
      </div>
    </div>
  );
}
