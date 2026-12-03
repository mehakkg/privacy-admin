"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, Scale } from "lucide-react";
import { RULING } from "@/lib/grievance/data";

/** 4.1 — Conflict ruling (DPO, full page). Rule category-by-category when Admin
 *  can't resolve a conflict (e.g. erasure vs statutory retention). Ruling is DPO-owned. */
export function ConflictRuling() {
  const [rows, setRows] = useState(RULING.rows.map((r) => ({ ...r })));
  const [issued, setIssued] = useState(false);
  const allRuled = rows.every((r) => r.reason.trim().length > 2);

  const set = (i: number, patch: Partial<typeof rows[number]>) => setRows((p) => p.map((r, j) => j === i ? { ...r, ...patch } : r));

  return (
    <div className="stack" style={{ gap: 14, maxWidth: 1040 }}>
      <Link href="/grievance-tasks" className="row-link" style={{ display: "inline-flex", width: "fit-content" }}><ArrowLeft size={14} /> Grievance tasks</Link>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10 }}>
        <div className="stack" style={{ gap: 4 }}>
          <p className="dh-kicker">Cross-role · DPO ruling</p>
          <h1 className="inv-title" style={{ margin: 0 }}>Conflict ruling · {RULING.caseId}</h1>
          <p className="cell-sub" style={{ margin: 0 }}>Erasure against a statutory retention duty — rule category by category so Admin can execute.</p>
        </div>
        <span className="gr-days"><i className="gr-tier amber" /> Day {RULING.dayOf} of {RULING.periodDays}</span>
      </div>

      {issued ? (
        <div className="cm-gate ok"><Scale size={16} /> Ruling issued — returned to Admin’s task and the grievance case. Logged.</div>
      ) : (
        <div className="gr-ruling">
          {/* context */}
          <aside className="inv-card stack" style={{ gap: 12 }}>
            <strong style={{ fontSize: 13 }}>Context</strong>
            <div className="stack" style={{ gap: 2 }}><span className="gr-k">Original request</span><span style={{ fontSize: 13 }}>{RULING.request}</span></div>
            <div className="stack" style={{ gap: 2 }}><span className="gr-k">Admin note</span><span style={{ fontSize: 13 }}>{RULING.adminNote}</span></div>
            <div className="stack" style={{ gap: 2 }}><span className="gr-k">Complainant</span><span style={{ fontSize: 13 }}>{RULING.complainant}</span></div>
            <div className="gr-lock"><Lock size={12} /> Ruling is DPO-owned</div>
          </aside>

          {/* ruling table */}
          <section className="inv-card stack" style={{ gap: 10 }}>
            <strong style={{ fontSize: 13 }}>Ruling by data category</strong>
            <table className="inv-table">
              <thead><tr><th>Category</th><th>Decision</th><th>Reason</th></tr></thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={r.category}>
                    <td style={{ fontWeight: 600 }}>{r.category}</td>
                    <td>
                      <div className="gr-seg">
                        {(["Retain", "Erase"] as const).map((d) => <button key={d} className={r.decision === d ? "on" : ""} onClick={() => set(i, { decision: d })}>{d}</button>)}
                      </div>
                    </td>
                    <td><input className="input" placeholder="Reason — cites the obligation" value={r.reason} onChange={(e) => set(i, { reason: e.target.value })} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="gr-panel"><span className="cell-sub">Required action for Admin (auto-summary): </span>{rows.filter((r) => r.decision === "Erase").map((r) => r.category).join(", ") || "none"} erased; {rows.filter((r) => r.decision === "Retain").map((r) => r.category).join(", ") || "none"} retained.</div>
            <div className="row" style={{ justifyContent: "flex-end", gap: 8 }}>
              <button className="btn sec">Request Legal input</button>
              <button className="btn primary" disabled={!allRuled} title={!allRuled ? "Every row needs a decision and reason" : undefined} onClick={() => setIssued(true)}><Scale size={14} /> Issue ruling</button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
