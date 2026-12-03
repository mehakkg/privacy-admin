"use client";

import { useState } from "react";
import { Lock } from "lucide-react";
import { PERIOD_HISTORY, ESCALATION } from "@/lib/grievance/data";

/** SH5 published response period + 2.2 escalation rules (DPO-owned, policy-locked). */
export function GrievanceSettings() {
  const [period, setPeriod] = useState(30);
  const [amber, setAmber] = useState(ESCALATION.amber);
  const [red, setRed] = useState(ESCALATION.red);
  const over90 = period > 90 || period < 1;
  const badOrder = amber >= red;

  return (
    <div className="stack" style={{ gap: 18, maxWidth: 820 }}>
      <div className="stack" style={{ gap: 4 }}>
        <p className="dh-kicker">Configure · Grievances</p>
        <h1 className="inv-title" style={{ margin: 0 }}>Grievance response period &amp; escalation</h1>
        <p className="cell-sub" style={{ margin: 0 }}>Set once by the DPO. Every clock in the module reads from the published period (Rule 14(3)); escalation fires on these thresholds.</p>
      </div>

      {/* SH5 */}
      <section className="inv-card stack" style={{ gap: 12 }}>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}><strong>Published response period</strong><span className="gr-lock"><Lock size={12} /> Set by DPO</span></div>
        <div className="grid-2" style={{ gap: 14, alignItems: "end" }}>
          <label className="gr-field"><span className="gr-lab">Response period (days)</span><input className="input" type="number" min={1} max={90} value={period} onChange={(e) => setPeriod(Number(e.target.value))} style={{ width: 120 }} />{over90 && <span className="sev-critical" style={{ fontSize: 12, marginTop: 4 }}>Must be 1–90 (Rule 14(3) cap)</span>}</label>
          <label className="gr-field"><span className="gr-lab">Effective date</span><input className="input" defaultValue="Today" style={{ width: 160 }} /></label>
        </div>
        <p className="cell-sub" style={{ margin: 0 }}>Rule 14(3) caps this at 90 days. Cases received from the effective date use this period.</p>
        <div className="gr-statement">“We respond to grievances within {over90 ? "—" : period} days of receipt.”</div>
        <div className="stack" style={{ gap: 4 }}>
          <span className="gr-lab">Change history</span>
          {PERIOD_HISTORY.map((h, i) => <div key={i} className="gr-hist"><span>{h.value} days</span><span className="cell-sub">effective {h.effective} · {h.by}</span></div>)}
        </div>
        <div className="row" style={{ justifyContent: "flex-end" }}><button className="btn primary" disabled={over90}>Publish period</button></div>
      </section>

      {/* 2.2 */}
      <section className="inv-card stack" style={{ gap: 12 }}>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}><strong>Escalation rules</strong><span className="gr-lock"><Lock size={12} /> Set by DPO</span></div>
        <div className="grid-2" style={{ gap: 14 }}>
          <label className="gr-field"><span className="gr-lab">Amber threshold (% of period)</span><input className="input" type="number" value={amber} onChange={(e) => setAmber(Number(e.target.value))} style={{ width: 120 }} /><span className="cell-sub" style={{ marginTop: 4 }}>Day {Math.round((amber / 100) * period)} of {period}</span></label>
          <label className="gr-field"><span className="gr-lab">Red threshold (% of period)</span><input className="input" type="number" value={red} onChange={(e) => setRed(Number(e.target.value))} style={{ width: 120 }} /><span className="cell-sub" style={{ marginTop: 4 }}>Day {Math.round((red / 100) * period)} of {period}</span></label>
        </div>
        {badOrder && <span className="sev-critical" style={{ fontSize: 12 }}>Amber must be below red.</span>}
        <div className="grid-2" style={{ gap: 14 }}>
          <label className="gr-field"><span className="gr-lab">Escalate to</span><select className="input"><option>DPO</option><option>DPO + CISO</option></select></label>
          <label className="gr-field"><span className="gr-lab">Fallback approver</span><select className="input"><option>DPO · Kavita Menon</option><option>CISO · Arvind Rao</option></select><span className="cell-sub" style={{ marginTop: 4 }}>Used when the Grievance Officer is also the DPO</span></label>
        </div>
        {/* preview bar */}
        <div className="stack" style={{ gap: 4 }}>
          <span className="gr-lab">Preview · {period}-day case</span>
          <div className="gr-dlbar" style={{ position: "relative" }}>
            <div className="gr-dlbar-fill green" style={{ width: "100%" }} />
            <span className="gr-dlbar-amber" style={{ left: `${amber}%` }} />
            <span className="gr-dlbar-red" style={{ left: `${red}%` }} />
          </div>
          <div className="row" style={{ justifyContent: "space-between" }}><span className="cell-sub">Day 0</span><span className="cell-sub">Day {period}</span></div>
        </div>
        <div className="row" style={{ justifyContent: "flex-end" }}><button className="btn primary" disabled={badOrder}>Save rules</button></div>
      </section>
    </div>
  );
}
