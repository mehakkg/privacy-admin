"use client";

import { useState } from "react";
import { X, Upload, ArrowRight, ShieldCheck, Check } from "lucide-react";
import { INBOX_TASKS, type InboxTask, type TaskStatus, type ThreeState, type SystemRow } from "@/lib/grievance/data";

const statusTone: Record<TaskStatus, string> = {
  New: "blue", "In progress": "blue", "Partially complete": "yellow", Overdue: "red", Complete: "green", Escalated: "red",
};
const stateTone: Record<ThreeState, string> = { "Pending": "gray", "Partially complete": "yellow", "Fully verified": "green" };

/** SH4 — Admin/DPO "Grievance tasks" inbox. Answer once; it lands on the case.
 *  Completion blocked without evidence; execution uses the per-system three-state checklist. */
export function GrievanceTaskInbox({ role = "Admin" }: { role?: "Admin" | "DPO" }) {
  const [active, setActive] = useState<InboxTask | null>(null);
  const [systems, setSystems] = useState<SystemRow[]>([]);
  const [hasEvidence, setHasEvidence] = useState(false);

  const openTask = (t: InboxTask) => { setActive(t); setSystems(t.systems ?? []); setHasEvidence(false); };
  const resolve = (name: string) => setSystems((p) => p.map((s) => s.name === name ? { ...s, state: "Fully verified", detail: "Evidence attached · just now" } : s));
  const execAllVerified = systems.length > 0 && systems.every((s) => s.state === "Fully verified");
  const canComplete = active?.type === "Execution" ? execAllVerified : hasEvidence;

  const tasks = INBOX_TASKS.filter((t) => t.assigneeRole === role || role === "Admin");

  return (
    <div className="stack" style={{ gap: 16 }}>
      <div className="stack" style={{ gap: 4 }}>
        <p className="dh-kicker">Operate · {role} queue</p>
        <h1 className="inv-title" style={{ margin: 0 }}>Grievance tasks <span className="wf-count" style={{ fontSize: 13 }}>{tasks.length}</span></h1>
        <p className="cell-sub" style={{ margin: 0 }}>Requests the Grievance Officer sent you. Answer once, with evidence, and it lands back on the case — the single channel that closes the audit’s Severity 4 &amp; 5 findings.</p>
      </div>

      <div className="inv-card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="inv-table">
          <thead><tr><th>Task</th><th>Case</th><th>Type</th><th>Due</th><th>Status</th><th></th></tr></thead>
          <tbody>
            {tasks.map((t) => (
              <tr key={t.id} className="gr-row" onClick={() => openTask(t)} role="link" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter") openTask(t); }}>
                <td style={{ fontWeight: 600 }}>{t.question}<div className="gr-id" style={{ fontWeight: 400 }}>{t.id}</div></td>
                <td className="cell-sub">{t.caseId}</td>
                <td><span className="pill gray">{t.type}</span></td>
                <td className="cell-sub">{t.due}</td>
                <td><span className={`pill ${statusTone[t.status]}`}>{t.status}</span></td>
                <td style={{ textAlign: "right" }}><span className="gr-open"><ArrowRight size={14} /></span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {active && (
        <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setActive(null); }}>
          <aside className="mp-drawer" role="dialog" style={{ width: 640, maxWidth: "96vw" }}>
            <div className="mp-drawer-head"><strong>{active.id} · {active.type}</strong><button className="icon-btn" onClick={() => setActive(null)}><X size={16} /></button></div>
            <div className="mp-drawer-body stack" style={{ gap: 14, padding: 18, overflow: "auto" }}>
              <div className="gr-panel"><span className="cell-sub">Case {active.caseId} · due {active.due}</span><p style={{ margin: "4px 0 0", fontSize: 14 }}>{active.question}</p></div>

              {active.type === "Execution" ? (
                <div className="stack" style={{ gap: 8 }}>
                  <strong style={{ fontSize: 13 }}>Per-system completion ({systems.filter((s) => s.state === "Fully verified").length}/{systems.length})</strong>
                  <table className="inv-table cm-sys">
                    <thead><tr><th>System</th><th>Status</th><th></th></tr></thead>
                    <tbody>
                      {systems.map((s) => (
                        <tr key={s.name}><td style={{ fontWeight: 600 }}>{s.name}<div className="cell-sub">{s.detail}</div></td><td><span className={`pill ${stateTone[s.state]}`}>{s.state}</span></td>
                          <td style={{ textAlign: "right" }}>{s.state !== "Fully verified" ? <button className="btn sec cm-mini" onClick={() => resolve(s.name)}>Attach evidence</button> : <Check size={15} className="cm-ok" />}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <label className="gr-field">
                  <span className="gr-lab">Evidence</span>
                  <button className={`gr-upload${hasEvidence ? " done" : ""}`} onClick={() => setHasEvidence(true)}>
                    {hasEvidence ? <><Check size={15} /> consent-log-export.pdf attached</> : <><Upload size={15} /> Attach evidence (required)</>}
                  </button>
                </label>
              )}
              <label className="gr-field"><span className="gr-lab">Notes</span><textarea className="input" rows={2} placeholder="Minimum-necessary context only" /></label>
            </div>
            <div className="mp-drawer-foot" style={{ padding: 12, borderTop: "1px solid var(--border)", display: "flex", gap: 8, justifyContent: "space-between" }}>
              {role === "Admin" ? <button className="btn sec">Escalate to DPO</button> : <span />}
              <button className="btn primary" disabled={!canComplete} title={!canComplete ? "Evidence required" : undefined} onClick={() => setActive(null)}><ShieldCheck size={14} /> Complete task</button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
