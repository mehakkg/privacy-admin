import { Lock, ArrowRight } from "lucide-react";
import { APPEALS, REVIEWER, type Tier } from "@/lib/grievance/data";

const tierClass: Record<Tier, string> = { red: "red", amber: "amber", green: "green" };
const statusTone: Record<string, string> = { Assigned: "blue", "In review": "blue", "Awaiting evidence": "yellow", Decided: "green" };

/** S5 — Appeals (list + 5.2 appeal-workspace concept). An appeal is a new linked case with its own clock; the original decider can view only. */
export function GrievanceAppeals() {
  return (
    <div className="stack" style={{ gap: 16 }}>
      <div className="stack" style={{ gap: 4 }}>
        <p className="dh-kicker">Operate · Grievances</p>
        <h1 className="inv-title" style={{ margin: 0 }}>Appeals</h1>
        <p className="cell-sub" style={{ margin: 0 }}>An internal appeal opens a new linked case with a fresh clock. A fresh reviewer decides it — the original decider can view only.</p>
      </div>

      <div className="inv-card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="inv-table">
          <thead><tr><th>Appeal</th><th>Of case</th><th>Complainant</th><th>Days left</th><th>Reviewer</th><th>Status</th></tr></thead>
          <tbody>
            {APPEALS.map((a) => (
              <tr key={a.id}>
                <td><span className="gr-id">{a.id}</span></td>
                <td className="cell-sub">{a.of}</td>
                <td style={{ fontWeight: 600 }}>{a.complainant}</td>
                <td><span className="gr-days"><i className={`gr-tier ${tierClass[a.tier]}`} />{a.daysLeft} days</span></td>
                <td className="cell-sub">{a.reviewer}</td>
                <td><span className={`pill ${statusTone[a.status]}`}>{a.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 5.2 appeal workspace concept — side by side */}
      <div className="stack" style={{ gap: 8 }}>
        <strong style={{ fontSize: 13 }}>Appeal workspace · {APPEALS[0].id}</strong>
        <div className="gr-appeal">
          <div className="inv-card stack" style={{ gap: 8 }}>
            <div className="row" style={{ justifyContent: "space-between" }}><strong style={{ fontSize: 13 }}>Original (closed)</strong><span className="pill gray"><Lock size={11} style={{ verticalAlign: -1 }} /> Sealed</span></div>
            <div className="gr-ov-grid one">
              <div><span className="gr-k">Verdict</span><span>Denied · retention of loan records</span></div>
              <div><span className="gr-k">Ground</span><span>S.12(3) · 7-year lending retention</span></div>
              <div><span className="gr-k">Response</span><span>Delivered 21 Oct 2026</span></div>
            </div>
          </div>
          <div className="inv-card stack" style={{ gap: 8 }}>
            <div className="row" style={{ justifyContent: "space-between" }}><strong style={{ fontSize: 13 }}>Appeal</strong><span className="pill blue">In review</span></div>
            <p style={{ margin: 0, fontSize: 13 }}><strong>What’s new:</strong> {APPEALS[0].reason}</p>
            <div className="gr-reviewer"><Lock size={12} /> Assigned to {REVIEWER.name}. {APPEALS[0].blocked}.</div>
            <div className="row" style={{ justifyContent: "flex-end", gap: 8 }}><button className="btn sec">Raise a task</button><button className="btn primary">Record decision <ArrowRight size={14} /></button></div>
          </div>
        </div>
      </div>
    </div>
  );
}
