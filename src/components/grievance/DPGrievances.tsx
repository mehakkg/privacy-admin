"use client";

import { useState } from "react";
import { ArrowLeft, Check, CircleDot, Lock } from "lucide-react";
import { DP_GRIEVANCES, DP_DENIED_REQUEST, PUBLISHED_PERIOD } from "@/lib/grievance/data";

type Mode = "list" | "raise" | "appeal";
const STEPS = ["Received", "Under review", "Responded"];

/** Data Principal portal — 1.1 raise a grievance, 1.2 acknowledgment & status, 5.1 appeal. */
export function DPGrievances() {
  const [mode, setMode] = useState<Mode>("list");
  const [appealOf, setAppealOf] = useState<string>("");
  const [submitted, setSubmitted] = useState<null | { id: string; kind: "grievance" | "appeal" }>(null);

  if (submitted) {
    return (
      <div className="pt-card stack" style={{ gap: 10, maxWidth: 560 }}>
        <div className="row" style={{ gap: 8, alignItems: "center" }}><span className="pt-brand-mark" style={{ background: "var(--green,#16a34a)" }}><Check size={15} /></span><strong style={{ fontSize: 16 }}>{submitted.kind === "appeal" ? "Appeal received" : "Grievance received"}</strong></div>
        <p className="cell-sub" style={{ margin: 0 }}>{submitted.id} · {new Date().toLocaleDateString()} — we’ll respond within {PUBLISHED_PERIOD} days of receipt. You can track it here any time.</p>
        <button className="btn primary" style={{ width: "fit-content" }} onClick={() => { setSubmitted(null); setMode("list"); }}>Track my grievances</button>
      </div>
    );
  }

  if (mode === "raise" || mode === "appeal") {
    const appeal = mode === "appeal";
    return (
      <div className="stack" style={{ gap: 14, maxWidth: 640 }}>
        <button className="row-link" style={{ width: "fit-content" }} onClick={() => setMode("list")}><ArrowLeft size={14} /> Back</button>
        <h2 style={{ margin: 0 }}>{appeal ? "Appeal this decision" : "Raise a grievance"}</h2>
        {/* carried-over card */}
        <div className="pt-card" style={{ borderLeft: "3px solid var(--accent)" }}>
          <span className="cell-sub">{appeal ? `Decision on ${appealOf}` : `Your request ${DP_DENIED_REQUEST.id}`}</span>
          <p style={{ margin: "4px 0 0", fontWeight: 600 }}>{appeal ? "Denied — loan records retained (S.12(3))" : `${DP_DENIED_REQUEST.type} · Denied ${DP_DENIED_REQUEST.denied}`}</p>
          <p className="cell-sub" style={{ margin: "2px 0 0" }}>{appeal ? "Attach anything new that supports your case." : DP_DENIED_REQUEST.reason}</p>
        </div>
        <label className="gr-field"><span className="gr-lab">{appeal ? "What’s wrong with this decision?" : "Tell us what’s wrong with this decision"}</span><textarea className="input" rows={4} maxLength={2000} placeholder={appeal ? "Explain why you think the decision is wrong" : "Describe your complaint"} /></label>
        {!appeal && <label className="gr-field"><span className="gr-lab">Contact preference</span><div className="gr-seg"><button className="on">Email</button><button>SMS</button></div></label>}
        <p className="cell-sub" style={{ margin: 0 }}>We’ll respond within {PUBLISHED_PERIOD} days of receipt.</p>
        <button className="btn primary" style={{ width: "fit-content" }} onClick={() => setSubmitted({ id: appeal ? "GRV-2026-0471" : "GRV-2026-0470", kind: appeal ? "appeal" : "grievance" })}>{appeal ? "Submit appeal" : "Submit grievance"}</button>
      </div>
    );
  }

  return (
    <div className="stack" style={{ gap: 14 }}>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ margin: 0 }}>Grievances</h2>
        <button className="btn primary" onClick={() => setMode("raise")}>Raise a grievance</button>
      </div>
      {DP_GRIEVANCES.map((g) => {
        const stepIdx = g.status === "Received" ? 0 : g.status === "Under review" ? 1 : 2;
        return (
          <div key={g.id} className="pt-card stack" style={{ gap: 10 }}>
            <div className="row" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
              <div className="stack" style={{ gap: 1 }}><strong>{g.id} · {g.category}</strong><span className="cell-sub">Received {g.received} · response due by {g.due}</span></div>
              <span className={`pill ${g.status === "Responded" ? "green" : "blue"}`}>{g.status}</span>
            </div>
            {/* stepper */}
            <div className="gr-dpstep">
              {STEPS.map((s, i) => (
                <div key={s} className={`gr-dpstep-i ${i < stepIdx ? "done" : i === stepIdx ? "on" : ""}`}>
                  <span className="gr-dpstep-dot">{i < stepIdx ? <Check size={11} /> : i === stepIdx ? <CircleDot size={11} /> : <span className="gr-dpstep-empty" />}</span>{s}
                </div>
              ))}
            </div>
            {g.status === "Responded" && (
              <div className="gr-panel" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: 13 }}>{g.outcome}</span>
                {g.canAppeal && <button className="btn sec cm-mini" onClick={() => { setAppealOf(g.id); setMode("appeal"); }}>Appeal this decision</button>}
              </div>
            )}
          </div>
        );
      })}
      <p className="cell-sub" style={{ fontSize: 12 }}><Lock size={11} style={{ verticalAlign: -1 }} /> Receipt time is system-stamped and drives your {PUBLISHED_PERIOD}-day response deadline.</p>
    </div>
  );
}
