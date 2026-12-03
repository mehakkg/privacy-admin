"use client";

import { useState } from "react";
import { Lock, Download, ShieldCheck, X, AlertTriangle } from "lucide-react";
import { SEALED_PACKS } from "@/lib/grievance/data";

/** S6 — Board-ready: sealed case packs (6.3 viewer + 6.4 export). The org never files with the Board; it holds a sealed, ready record (D6). */
export function GrievanceBoard() {
  const [exportId, setExportId] = useState<string | null>(null);
  return (
    <div className="stack" style={{ gap: 16 }}>
      <div className="stack" style={{ gap: 4 }}>
        <p className="dh-kicker">Govern · Grievances</p>
        <h1 className="inv-title" style={{ margin: 0 }}>Board-ready packs</h1>
        <p className="cell-sub" style={{ margin: 0 }}>The Data Principal approaches the Board — the organisation holds a sealed, tamper-evident record in case they file. Sealing freezes the record; later changes are recorded as amendments.</p>
      </div>

      <div className="gr-board-note"><ShieldCheck size={15} /> Every terminal case seals with a hash + timestamp. Exports record who, when and why.</div>

      <div className="inv-card" style={{ padding: 0, overflow: "hidden" }}>
        <table className="inv-table">
          <thead><tr><th>Case</th><th>Complainant</th><th>Outcome</th><th>Sealed</th><th>Hash</th><th>Items</th><th>Amendments</th><th></th></tr></thead>
          <tbody>
            {SEALED_PACKS.map((p) => (
              <tr key={p.id}>
                <td><span className="gr-id">{p.id}</span></td>
                <td style={{ fontWeight: 600 }}>{p.complainant}</td>
                <td><span className={`pill ${p.outcome.startsWith("Denied") ? "red" : "green"}`}>{p.outcome}</span></td>
                <td className="cell-sub">{p.sealed}</td>
                <td className="cell-sub" style={{ fontFamily: "var(--mono,monospace)" }}><Lock size={11} style={{ verticalAlign: -1 }} /> {p.hash}</td>
                <td className="tnum">{p.items}/8</td>
                <td>{p.amendments > 0 ? <span className="pill yellow">{p.amendments} amendment</span> : <span className="cell-sub">0</span>}</td>
                <td style={{ textAlign: "right" }}><button className="btn sec cm-mini" onClick={() => setExportId(p.id)}><Download size={13} /> Export</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 6.4 export pack */}
      {exportId && (
        <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) setExportId(null); }}>
          <div className="modal std-modal" role="dialog" aria-modal="true" style={{ width: 480, maxWidth: "94vw" }}>
            <div className="std-modal-head"><h3 style={{ margin: 0 }}>Export pack · {exportId}</h3><button className="icon-btn" onClick={() => setExportId(null)}><X size={16} /></button></div>
            <div className="std-modal-body stack" style={{ gap: 12 }}>
              <label className="gr-field"><span className="gr-lab">Format</span><select className="input"><option>PDF + attachments zip</option><option>PDF only</option></select></label>
              <label className="gr-field"><span className="gr-lab">Purpose (required)</span><select className="input"><option>Board request</option><option>Audit</option><option>Internal</option></select></label>
              <p className="cm-impact" style={{ color: "var(--yellow-text,#92600a)" }}><AlertTriangle size={13} /> This pack contains third-party personal data — recorded on export.</p>
            </div>
            <div className="std-modal-foot"><button className="btn" onClick={() => setExportId(null)}>Cancel</button><button className="btn primary" onClick={() => setExportId(null)}><Download size={14} /> Download</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
