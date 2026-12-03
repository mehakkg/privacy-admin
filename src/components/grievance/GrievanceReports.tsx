import { AlertTriangle, ArrowRight } from "lucide-react";
import { REPORT, CLUSTERS, FINDINGS, type FindingStatus } from "@/lib/grievance/data";

const findingTone: Record<FindingStatus, string> = { Raised: "blue", Accepted: "yellow", Rejected: "red", Fixed: "green", Verified: "green" };
const barMax = Math.max(...REPORT.categories.map((c) => c.value));

/** S7 — Systemic reporting (7.1 report + 7.2 clusters + 7.4 findings tracker). Each case measured against its own deadline. */
export function GrievanceReports() {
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
              {!c.findingOpen && <div className="row" style={{ justifyContent: "flex-end" }}><button className="btn sec cm-mini">Create finding</button></div>}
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
    </div>
  );
}
