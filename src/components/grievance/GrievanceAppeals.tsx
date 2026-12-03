"use client";

import { useState } from "react";
import { Lock, ArrowRight, X, Check } from "lucide-react";
import { APPEALS, REVIEWER, type Tier } from "@/lib/grievance/data";

const tierClass: Record<Tier, string> = { red: "red", amber: "amber", green: "green" };
const statusTone: Record<string, string> = { Assigned: "blue", "In review": "blue", "Awaiting evidence": "yellow", Decided: "green" };

/** S5 — Appeals (list + 5.2 workspace + 5.4 decision + 5.3 reviewer exception). */
export function GrievanceAppeals() {
  const [decide, setDecide] = useState(false);
  const [exception, setException] = useState(false);
  const [decision, setDecision] = useState<"Upheld" | "Reversed" | "Partly reversed" | null>(null);
  const [recorded, setRecorded] = useState<null | string>(null);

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

      {/* 5.2 appeal workspace — side by side */}
      <div className="stack" style={{ gap: 8 }}>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
          <strong style={{ fontSize: 13 }}>Appeal workspace · {APPEALS[0].id}</strong>
          <button className="btn sec cm-mini" onClick={() => setException(true)}>No independent reviewer?</button>
        </div>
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
            <div className="row" style={{ justifyContent: "space-between" }}><strong style={{ fontSize: 13 }}>Appeal</strong><span className={`pill ${recorded ? "green" : "blue"}`}>{recorded ?? "In review"}</span></div>
            <p style={{ margin: 0, fontSize: 13 }}><strong>What’s new:</strong> {APPEALS[0].reason}</p>
            <div className="gr-reviewer"><Lock size={12} /> Assigned to {REVIEWER.name}. {APPEALS[0].blocked}.</div>
            {recorded === "Reversed" && (
              <div className="gr-panel"><span className="gr-k">Execution preview</span><div style={{ fontSize: 13 }}>Erase Meera Iyer’s data across CRM, Data warehouse, Archive · Ritu Nair</div></div>
            )}
            <div className="row" style={{ justifyContent: "flex-end", gap: 8 }}>
              <button className="btn sec">Raise a task</button>
              {recorded ? <span className="cell-sub">Decision recorded</span> : <button className="btn primary" onClick={() => setDecide(true)}>Record decision <ArrowRight size={14} /></button>}
            </div>
          </div>
        </div>
      </div>

      {/* 5.4 appeal decision */}
      {decide && (
        <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setDecide(false); }}>
          <div className="modal std-modal" role="dialog" aria-modal="true" style={{ width: 560, maxWidth: "94vw" }}>
            <div className="std-modal-head"><h3 style={{ margin: 0 }}>Appeal decision · {APPEALS[0].id}</h3><button className="icon-btn" onClick={() => setDecide(false)}><X size={16} /></button></div>
            <div className="std-modal-body stack" style={{ gap: 12 }}>
              <div className="gr-panel"><span className="gr-k">What’s new</span><div style={{ fontSize: 13 }}>Original ground: 7-year lending retention. New information: account was a savings account; no loan on record.</div></div>
              <div className="gr-field"><span className="gr-lab">Decision</span>
                <div className="gr-seg">{(["Upheld", "Reversed", "Partly reversed"] as const).map((d) => <button key={d} className={decision === d ? "on" : ""} onClick={() => setDecision(d)}>{d}</button>)}</div>
              </div>
              <label className="gr-field"><span className="gr-lab">Reasoning (required)</span><textarea className="input" rows={3} placeholder="Why this decision" /></label>
              {decision === "Reversed" && <p className="cm-impact"><Check size={13} /> Reversal raises an execution task to Admin and holds the appeal open until Fully verified.</p>}
            </div>
            <div className="std-modal-foot"><button className="btn" onClick={() => setDecide(false)}>Cancel</button><button className="btn primary" disabled={!decision} onClick={() => { setRecorded(decision); setDecide(false); }}>Record decision</button></div>
          </div>
        </div>
      )}

      {/* 5.3 reviewer exception */}
      {exception && (
        <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setException(false); }}>
          <div className="modal std-modal" role="dialog" aria-modal="true" style={{ width: 480, maxWidth: "94vw" }}>
            <div className="std-modal-head"><h3 style={{ margin: 0 }}>Reviewer exception</h3><button className="icon-btn" onClick={() => setException(false)}><X size={16} /></button></div>
            <div className="std-modal-body stack" style={{ gap: 12 }}>
              <p className="cell-sub" style={{ margin: 0 }}>Used only when no independent reviewer exists. The exception is approved and recorded so the process stays defensible.</p>
              <label className="gr-field"><span className="gr-lab">Reason (required)</span><textarea className="input" rows={2} placeholder="Why no independent reviewer is available" /></label>
              <label className="gr-field"><span className="gr-lab">Proposed reviewer</span><input className="input" placeholder="Name" /></label>
              <p className="cm-impact"><Lock size={13} /> Goes to Kavita Menon (DPO) — self-approval is blocked.</p>
            </div>
            <div className="std-modal-foot"><button className="btn" onClick={() => setException(false)}>Cancel</button><button className="btn primary" onClick={() => setException(false)}>Request exception</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
