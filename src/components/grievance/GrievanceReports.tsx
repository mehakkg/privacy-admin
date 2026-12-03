"use client";

import { useState } from "react";
import { AlertTriangle, X, Check } from "lucide-react";
import { REPORT, CLUSTERS, FINDINGS, type FindingStatus } from "@/lib/grievance/data";

const findingTone: Record<FindingStatus, string> = { Raised: "blue", Accepted: "yellow", Rejected: "red", Fixed: "green", Verified: "green" };
const barMax = Math.max(...REPORT.categories.map((c) => c.value));

/** S7 — Systemic reporting (7.1 report + 7.2 clusters + 7.4 findings tracker). Each case measured against its own deadline. */
export function GrievanceReports() {
  const [finding, setFinding] = useState<null | (typeof CLUSTERS)[number]>(null);
  const [sent, setSent] = useState(false);
  return (
    <div className="stack" style={{ gap: 18 }}>
      <div className="gr-head">
        <div className="stack" style={{ gap: 4 }}>
          <p className="dh-kicker">Govern · Grievances</p>
          <h1 className="inv-title" style={{ margin: 0 }}>Grievance report</h1>
          <p className="cell-sub" style={{ margin: 0 }}>{REPORT.period} · each case measured against its own published deadline.</p>
        </div>
        <button className="btn sec">Export report</button>
      </div>

      {/* 7.1 stat tiles */}
      <div className="gr-kpis">
        {REPORT.stats.map((s) => (
          <div key={s.label} className={`gr-kpi ${s.tone === "red" ? "red" : "blue"}`}>
            <span className="gr-kpi-v">{s.value}{s.sub && <span className="gr-kpi-sub"> · {s.sub}</span>}</span>
            <span className="gr-kpi-l">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="gr-report-grid">
        <div className="stack" style={{ gap: 14 }}>
          {/* outcomes */}
          <div className="inv-card stack" style={{ gap: 10 }}>
            <strong style={{ fontSize: 13 }}>Outcomes</strong>
            <div className="gr-outcomes">
              {REPORT.outcomes.map((o) => (
                <div key={o.label} className="gr-outcome"><span className={`gr-dot ${o.tone}`} /><span className="gr-outcome-l">{o.label}</span><span className="gr-outcome-v">{o.value}</span></div>
              ))}
            </div>
          </div>
          {/* top categories */}
          <div className="inv-card stack" style={{ gap: 10 }}>
            <strong style={{ fontSize: 13 }}>Top categories</strong>
            {REPORT.categories.map((c) => (
              <div key={c.label} className="gr-catbar"><span className="gr-catbar-l">{c.label}</span><span className="gr-catbar-track"><span className="gr-catbar-fill" style={{ width: `${(c.value / barMax) * 100}%` }} /></span><span className="gr-catbar-v">{c.value}</span></div>
            ))}
            <p className="cm-impact" style={{ color: "var(--yellow-text,#92600a)" }}><AlertTriangle size={13} /> {REPORT.uncategorised} cases have no category · Fix</p>
          </div>
        </div>

        {/* 7.2 suggested clusters */}
        <div className="stack" style={{ gap: 10 }}>
          <strong style={{ fontSize: 13 }}>Suggested clusters</strong>
          {CLUSTERS.map((c) => (
            <div key={c.id} className="inv-card stack" style={{ gap: 6 }}>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
                <strong style={{ fontSize: 13 }}>{c.cases} cases · {c.title}</strong>
                {c.findingOpen && <span className="pill green">Finding open</span>}
              </div>
              <span className="cell-sub">{c.system} · {c.period}</span>
              <div className="row" style={{ gap: 4, flexWrap: "wrap" }}>{c.samples.map((s) => <span key={s} className="gr-samplechip">{s}</span>)}</div>
              {!c.findingOpen && <div className="row" style={{ justifyContent: "flex-end" }}><button className="btn sec cm-mini" onClick={() => { setFinding(c); setSent(false); }}>Create finding</button></div>}
            </div>
          ))}
        </div>
      </div>

      {/* 7.4 findings tracker */}
      <div className="stack" style={{ gap: 8 }}>
        <strong style={{ fontSize: 13 }}>Findings tracker</strong>
        <div className="inv-card" style={{ padding: 0, overflow: "hidden" }}>
          <table className="inv-table">
            <thead><tr><th>Finding</th><th>Status</th><th>Owner</th><th>Cases</th><th>Recommendation</th><th>Repeats</th></tr></thead>
            <tbody>
              {FINDINGS.map((f) => (
                <tr key={f.id}>
                  <td><span className="gr-id">{f.id}</span><div style={{ fontWeight: 600 }}>{f.title}</div></td>
                  <td><span className={`pill ${findingTone[f.status]}`}>{f.status}</span></td>
                  <td className="cell-sub">{f.owner}</td>
                  <td className="tnum">{f.cases}</td>
                  <td className="cell-sub">{f.recommendation}</td>
                  <td className="cell-sub">{f.repeats ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 7.3 systemic finding form */}
      {finding && (
        <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setFinding(null); }}>
          <div className="modal std-modal" role="dialog" aria-modal="true" style={{ width: 640, maxWidth: "96vw" }}>
            <div className="std-modal-head"><h3 style={{ margin: 0 }}>Systemic finding</h3><button className="icon-btn" onClick={() => setFinding(null)}><X size={16} /></button></div>
            <div className="std-modal-body stack" style={{ gap: 12 }}>
              {sent ? (
                <div className="cm-gate ok"><Check size={16} /> Finding sent to the DPO with status Raised. Tracked below.</div>
              ) : (
                <>
                  <label className="gr-field"><span className="gr-lab">Title</span><input className="input" defaultValue={finding.title} /></label>
                  <div className="gr-field"><span className="gr-lab">Linked cases ({finding.samples.length})</span><div className="row" style={{ gap: 4, flexWrap: "wrap" }}>{finding.samples.map((s) => <span key={s} className="gr-samplechip">{s}</span>)}</div></div>
                  <label className="gr-field"><span className="gr-lab">Root cause</span><textarea className="input" rows={2} defaultValue={`Recurring in ${finding.system}`} /></label>
                  <label className="gr-field"><span className="gr-lab">Recommendation</span><input className="input" defaultValue="Fix consent-withdrawal sync to the marketing platform" /></label>
                  <div className="grid-2" style={{ gap: 12 }}>
                    <label className="gr-field"><span className="gr-lab">Proposed owner</span><select className="input"><option>CISO · Arvind Rao</option><option>Admin · Ritu Nair</option></select></label>
                    <label className="gr-field"><span className="gr-lab">Affected system</span><input className="input" defaultValue={finding.system} /></label>
                  </div>
                </>
              )}
            </div>
            <div className="std-modal-foot">{sent ? <button className="btn primary" onClick={() => setFinding(null)}>Done</button> : <><button className="btn" onClick={() => setFinding(null)}>Save draft</button><button className="btn primary" onClick={() => setSent(true)}>Send to DPO</button></>}</div>
          </div>
        </div>
      )}
    </div>
  );
}
