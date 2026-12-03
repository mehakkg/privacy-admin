import { Lock, Download, ShieldCheck } from "lucide-react";
import { SEALED_PACKS } from "@/lib/grievance/data";

/** S6 — Board-ready: sealed case packs (6.3 viewer + 6.4 export). The org never files with the Board; it holds a sealed, ready record (D6). */
export function GrievanceBoard() {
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
                <td style={{ textAlign: "right" }}><button className="btn sec cm-mini"><Download size={13} /> Export</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
