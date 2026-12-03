"use client";

import { useMemo, useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowLeft, Lock, Clock, Check, X, CircleDot, ShieldCheck, AlertTriangle, Paperclip, Plus, FileText, History, Undo2 } from "lucide-react";
import { CASE, closeChecklist, PUBLISHED_PERIOD, ESCALATION, PRINCIPAL_HISTORY, type ThreeState, type SystemRow } from "@/lib/grievance/data";

const stateTone: Record<ThreeState, string> = { "Pending": "gray", "Partially complete": "yellow", "Fully verified": "green" };
const TABS = ["Overview", "Timeline", "Tasks", "Evidence", "Responses", "Audit log"] as const;
type Tab = (typeof TABS)[number];

export function CaseWorkspace() {
  const [tab, setTab] = useState<Tab>("Overview");
  const [verdictRecorded, setVerdictRecorded] = useState(CASE.verdict.recorded);
  const [systems, setSystems] = useState<SystemRow[]>(CASE.task.systems);
  const [responseSent, setResponseSent] = useState(false);
  const [closed, setClosed] = useState(false);
  const [sealed, setSealed] = useState(false);
  // modals
  const [raiseOpen, setRaiseOpen] = useState(false);
  const [packOpen, setPackOpen] = useState(false);
  const [closeOpen, setCloseOpen] = useState(false);
  const [denyOpen, setDenyOpen] = useState(false);
  const [sealOpen, setSealOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [toast, setToast] = useState(false);

  const allVerified = systems.every((s) => s.state === "Fully verified");

  // pack meter: recompute from live state
  const pack = useMemo(() => CASE.pack.map((p) => {
    if (p.label === "Verdict and reason") return { ...p, state: verdictRecorded ? "done" : "gap" as const };
    if (p.label === "Response" || p.label === "Delivery receipt") return { ...p, state: responseSent ? "done" : "gap" as const };
    return p;
  }), [verdictRecorded, responseSent]);
  const packDone = pack.filter((p) => p.state === "done").length;
  const packTotal = pack.filter((p) => p.state !== "na").length;

  // state-driven next action (SH2)
  const next = sealed ? null
    : closed ? { label: "Seal pack", fn: () => setSealOpen(true) }
    : !verdictRecorded ? { label: "Record verdict", fn: () => setTab("Overview") }
    : !responseSent ? { label: "Draft response", fn: () => setDenyOpen(true) }
    : { label: "Close case", fn: () => setCloseOpen(true) };

  const resolve = (name: string) => setSystems((p) => p.map((s) => s.name === name ? { ...s, state: "Fully verified", detail: "Evidence received · just now" } : s));

  return (
    <div className="stack" style={{ gap: 14 }}>
      <Link href="/grievances" className="row-link" style={{ display: "inline-flex", width: "fit-content" }}><ArrowLeft size={14} /> Grievance queue</Link>

      {/* Header */}
      <div className="gr-ws-head">
        <div className="stack" style={{ gap: 6 }}>
          <div className="row" style={{ gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <span className="gr-id">{CASE.id}</span>
            <h1 className="inv-title" style={{ margin: 0, fontSize: 20 }}>{CASE.complainant} · {CASE.category}</h1>
            <span className={`pill ${sealed ? "gray" : closed ? "green" : "blue"}`}>{sealed ? "Sealed" : closed ? "Closed" : CASE.status}</span>
          </div>
          <p className="cell-sub" style={{ margin: 0 }}>
            <Lock size={11} style={{ verticalAlign: -1 }} /> Received {CASE.received} · {CASE.receivedNote} · {CASE.channel}
          </p>
          {/* days-left bar */}
          <div className="gr-dlbar" title={`Day ${CASE.dayOf} of ${PUBLISHED_PERIOD}`}>
            <div className={`gr-dlbar-fill ${CASE.tier}`} style={{ width: `${(CASE.dayOf / PUBLISHED_PERIOD) * 100}%` }} />
            <span className="gr-dlbar-amber" style={{ left: `${ESCALATION.amber}%` }} />
            <span className="gr-dlbar-red" style={{ left: `${ESCALATION.red}%` }} />
          </div>
          <div className="row" style={{ gap: 12, alignItems: "center" }}>
            <span className="gr-days"><i className={`gr-tier ${CASE.tier}`} />{CASE.daysLeft} days left · due {CASE.deadline}</span>
            <span className={`gr-holder ${CASE.holder.kind}`}>{CASE.holder.label}</span>
          </div>
        </div>
        <div className="stack" style={{ gap: 8, alignItems: "flex-end" }}>
          <button className="gr-packmeter" onClick={() => setPackOpen((o) => !o)}>
            <span className="gr-ring" style={{ "--pct": `${(packDone / packTotal) * 360}deg` } as CSSProperties}><span>{packDone}/{packTotal}</span></span>
            Pack
          </button>
          {next && <button className="btn primary" onClick={next.fn}>{next.label}</button>}
          <button className="btn sec" onClick={() => setRaiseOpen(true)}><Plus size={14} /> Raise a task</button>
          {packOpen && <PackPopover pack={pack} onJump={(t) => { setTab(t as Tab); setPackOpen(false); }} onClose={() => setPackOpen(false)} />}
        </div>
      </div>

      {/* Tabs */}
      <div className="wf-tabs">
        {TABS.map((t) => <button key={t} className={tab === t ? "on" : ""} onClick={() => setTab(t)}>{t}</button>)}
      </div>

      {tab === "Overview" && (
        <div className="stack" style={{ gap: 12 }}>
          {/* 3.1 standing check — collapsed summary */}
          <div className="gr-panel done">
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <span className="row" style={{ gap: 8 }}><Check size={15} className="cm-ok" /> <strong>In scope</strong> · {CASE.standing.basis}</span>
              <span className="cell-sub">Standing check · {CASE.standing.by}, {CASE.standing.on}</span>
            </div>
          </div>

          {/* linked request */}
          <div className="inv-card stack" style={{ gap: 6 }}>
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: 13 }}>Overview</strong>
              <button className="btn sec cm-mini" onClick={() => setHistoryOpen(true)}><History size={13} /> Principal history</button>
            </div>
            <div className="gr-ov-grid">
              <div><span className="gr-k">Complainant</span><span>{CASE.complainant} · {CASE.identifier}</span></div>
              <div><span className="gr-k">Channel</span><span>{CASE.channel}</span></div>
              <div><span className="gr-k">Category</span><span>{CASE.category}</span></div>
              <div><span className="gr-k">Linked request</span><span>{CASE.linkedRequest}</span></div>
            </div>
          </div>

          {/* 3.3 verdict */}
          <VerdictPanel recorded={verdictRecorded} onRecord={() => setVerdictRecorded(true)} />
        </div>
      )}

      {tab === "Timeline" && (
        <div className="inv-card stack" style={{ gap: 10 }}>
          <strong style={{ fontSize: 13 }}>Timeline</strong>
          <ul className="cm-timeline">
            {CASE.timeline.map((e, i) => (
              <li key={i}><span className={`cm-tl-dot ${e.type === "escalation" ? "" : ""}`} /><div className="stack" style={{ gap: 1 }}><span style={{ fontSize: 13 }}>{e.what}</span><span className="cell-sub">{e.t} · {e.who}</span></div></li>
            ))}
            {responseSent && <li><span className="cm-tl-dot" /><div className="stack" style={{ gap: 1 }}><span style={{ fontSize: 13 }}>Response sent · Delivered</span><span className="cell-sub">just now · Farah Siddiqui</span></div></li>}
          </ul>
        </div>
      )}

      {tab === "Tasks" && (
        <RemedyProgress systems={systems} allVerified={allVerified} onResolve={resolve} closed={closed} />
      )}

      {tab === "Evidence" && (
        <div className="inv-card stack" style={{ gap: 8 }}>
          <strong style={{ fontSize: 13 }}>Evidence ({CASE.evidence.length})</strong>
          {CASE.evidence.map((e, i) => (
            <div key={i} className="gr-ev"><Paperclip size={13} className="cell-sub" /><span className="stack" style={{ gap: 0 }}><span style={{ fontSize: 13 }}>{e.label}</span><span className="cell-sub">{e.source} · {e.stamp}</span></span></div>
          ))}
        </div>
      )}

      {tab === "Responses" && (
        <ResponsesTab sent={responseSent} onCompose={() => setDenyOpen(true)} />
      )}

      {tab === "Audit log" && (
        <div className="inv-card" style={{ padding: 0, overflow: "hidden" }}>
          <table className="inv-table"><thead><tr><th>Time</th><th>Actor</th><th>Event</th></tr></thead>
            <tbody>{CASE.audit.map((a, i) => <tr key={i}><td className="cell-sub tnum">{a.t}</td><td className="cell-sub">{a.actor}</td><td style={{ fontFamily: "var(--mono,monospace)", fontSize: 12 }}>{a.event}</td></tr>)}</tbody>
          </table>
          <p className="cell-sub" style={{ padding: "8px 14px", margin: 0, borderTop: "1px solid var(--border)" }}><Lock size={11} style={{ verticalAlign: -1 }} /> System-written, never editable.</p>
        </div>
      )}

      {raiseOpen && <RaiseTaskModal onClose={() => setRaiseOpen(false)} />}
      {closeOpen && <CloseModal verdictRecorded={verdictRecorded} allVerified={allVerified} responseSent={responseSent} onClose={() => setCloseOpen(false)} onDone={() => { setClosed(true); setCloseOpen(false); setSealOpen(true); }} onOverride={() => {}} />}
      {denyOpen && <DenialComposer onClose={() => setDenyOpen(false)} onSend={() => { setResponseSent(true); setToast(true); setDenyOpen(false); setTab("Responses"); }} />}
      {sealOpen && <SealModal onClose={() => setSealOpen(false)} onDone={() => { setSealed(true); setSealOpen(false); }} />}
      {historyOpen && <HistoryPanel onClose={() => setHistoryOpen(false)} />}

      {/* 4.4 — sent, with delay */}
      {toast && (
        <div className="gr-toast">
          <Clock size={14} /> Response sends in 9:42
          <button className="gr-toast-undo" onClick={() => { setResponseSent(false); setToast(false); }}><Undo2 size={13} /> Undo</button>
          <button className="icon-btn" onClick={() => setToast(false)}><X size={14} /></button>
        </div>
      )}
    </div>
  );
}

/** 3.2 — Principal history side panel. */
function HistoryPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <aside className="mp-drawer" role="dialog" style={{ width: 420, maxWidth: "94vw" }}>
        <div className="mp-drawer-head"><strong>Principal history · {CASE.complainant}</strong><button className="icon-btn" onClick={onClose}><X size={16} /></button></div>
        <div className="mp-drawer-body stack" style={{ gap: 10, padding: 18, overflow: "auto" }}>
          <div className="row" style={{ gap: 4, flexWrap: "wrap" }}>{["Consents", "Requests", "Audit", "Processors"].map((f) => <span key={f} className="gr-samplechip" style={{ fontSize: 11 }}>{f}</span>)}</div>
          <ul className="cm-timeline">
            {PRINCIPAL_HISTORY.map((h, i) => (
              <li key={i}><span className="cm-tl-dot" /><div className="stack" style={{ gap: 1, flex: 1 }}><span style={{ fontSize: 13 }}>{h.what}</span><span className="cell-sub">{h.t} · {h.type}</span></div><button className="icon-btn" title="Attach as evidence"><Paperclip size={14} /></button></li>
            ))}
          </ul>
          <p className="cell-sub" style={{ margin: 0 }}>Attach any item to the case Evidence tab with its source and timestamp.</p>
        </div>
      </aside>
    </div>
  );
}

function VerdictPanel({ recorded, onRecord }: { recorded: boolean; onRecord: () => void }) {
  const [reason, setReason] = useState("");
  if (recorded) {
    return (
      <div className="gr-panel done">
        <div className="row" style={{ justifyContent: "space-between" }}>
          <span className="row" style={{ gap: 8 }}><Check size={15} className="cm-ok" /> <strong>Verdict: {CASE.verdict.suggested}</strong> · {CASE.verdict.ground}</span>
          <span className="cell-sub">Recorded · Farah Siddiqui</span>
        </div>
      </div>
    );
  }
  return (
    <div className="inv-card stack" style={{ gap: 10 }}>
      <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}><strong style={{ fontSize: 13 }}>Verdict</strong><span className="pill yellow">Reason required</span></div>
      <div className="grid-2" style={{ gap: 10 }}>
        <label className="gr-field"><span className="gr-lab">Outcome</span><select className="input" defaultValue="Valid"><option>Valid</option><option>Partly valid</option><option>Not legally valid</option></select></label>
        <label className="gr-field"><span className="gr-lab">Legal ground</span><select className="input" defaultValue={CASE.verdict.ground}><option>{CASE.verdict.ground}</option><option>S.12(3) — erasure subject to retention</option><option>S.13(1) — grievance redressal</option></select></label>
      </div>
      <label className="gr-field"><span className="gr-lab">Reason</span><textarea className="input" rows={2} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Why this outcome — this is what the Board reads" /></label>
      <div className="row" style={{ justifyContent: "flex-end" }}><button className="btn primary" disabled={reason.trim().length < 3} onClick={onRecord}>Record verdict</button></div>
    </div>
  );
}

function RemedyProgress({ systems, allVerified, onResolve, closed }: { systems: SystemRow[]; allVerified: boolean; onResolve: (n: string) => void; closed: boolean }) {
  const verified = systems.filter((s) => s.state === "Fully verified").length;
  const rollup: ThreeState = allVerified ? "Fully verified" : verified > 0 ? "Partially complete" : "Pending";
  return (
    <div className="stack" style={{ gap: 12 }}>
      <div className="inv-card stack" style={{ gap: 10 }}>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
          <div className="stack" style={{ gap: 2 }}><strong style={{ fontSize: 13 }}>{CASE.task.title}</strong><span className="cell-sub">{CASE.task.assignee} · due {CASE.task.due}</span></div>
          <span className={`pill ${stateTone[rollup]}`}>{rollup}</span>
        </div>
        <table className="inv-table cm-sys">
          <thead><tr><th>System / processor</th><th>Status</th><th>Evidence</th><th></th></tr></thead>
          <tbody>
            {systems.map((s) => (
              <tr key={s.name}>
                <td style={{ fontWeight: 600 }}>{s.name}</td>
                <td><span className={`pill ${stateTone[s.state]}`}>{s.state}</span></td>
                <td className="cell-sub">{s.detail}</td>
                <td style={{ textAlign: "right" }}>{s.state !== "Fully verified" && !closed ? <button className="btn sec cm-mini" onClick={() => onResolve(s.name)}>Mark verified</button> : <Check size={15} className="cm-ok" />}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
          <span className="cell-sub"><CircleDot size={12} style={{ verticalAlign: -1 }} /> Completion is system-verified from Admin’s task — never asserted here.</span>
          {!allVerified && !closed && <button className="btn sec">Nudge Ritu</button>}
        </div>
      </div>
    </div>
  );
}

function ResponsesTab({ sent, onCompose }: { sent: boolean; onCompose: () => void }) {
  return (
    <div className="stack" style={{ gap: 12 }}>
      {/* 4.2 outcome by data category */}
      <div className="inv-card stack" style={{ gap: 8 }}>
        <strong style={{ fontSize: 13 }}>Outcome by data category</strong>
        <table className="inv-table">
          <thead><tr><th>Category</th><th>Outcome</th><th>Ground</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>Marketing profile</td><td><span className="pill green">Erased</span></td><td className="cell-sub">S.6(4)</td><td><span className="pill green">Fully verified</span></td></tr>
            <tr><td>App analytics</td><td><span className="pill green">Erased</span></td><td className="cell-sub">S.6(4)</td><td><span className="pill yellow">Partially complete</span></td></tr>
            <tr><td>Loan records</td><td><span className="pill amber">Retained</span></td><td className="cell-sub">S.12(3) · 7-yr lending retention</td><td><span className="pill gray">N/A</span></td></tr>
          </tbody>
        </table>
      </div>
      {sent ? (
        <div className="gr-panel done">
          <div className="row" style={{ gap: 8, alignItems: "center" }}><Check size={15} className="cm-ok" /> <strong>Response sent</strong> · Delivered · onward-right line included</div>
        </div>
      ) : (
        <div className="inv-card row" style={{ justifyContent: "space-between", alignItems: "center" }}>
          <span className="cell-sub">Draft a response that cites each retained category’s section and the DP’s onward right.</span>
          <button className="btn primary" onClick={onCompose}><FileText size={14} /> Open denial composer</button>
        </div>
      )}
    </div>
  );
}

/* ---- Pack meter popover (6.1) ---- */
function PackPopover({ pack, onJump, onClose }: { pack: { label: string; state: string; note?: string; tab: string }[]; onJump: (t: string) => void; onClose: () => void }) {
  return (
    <>
      <div className="gr-pop-scrim" onClick={onClose} />
      <div className="gr-pop" role="dialog">
        <div className="gr-pop-head"><strong>Board-ready pack</strong><button className="icon-btn" onClick={onClose}><X size={14} /></button></div>
        <ul className="gr-pack-list">
          {pack.map((p) => (
            <li key={p.label} className={p.state} onClick={() => p.state !== "na" && onJump(p.tab)}>
              <span className="gr-pack-ic">{p.state === "done" ? <Check size={13} /> : p.state === "na" ? "—" : <AlertTriangle size={12} />}</span>
              <span className="stack" style={{ gap: 0 }}><span style={{ fontSize: 13 }}>{p.label}</span>{p.note && <span className="cell-sub">{p.note}</span>}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/* ---- SH3 Raise case task ---- */
function RaiseTaskModal({ onClose }: { onClose: () => void }) {
  const [type, setType] = useState("Execution");
  return (
    <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal std-modal" role="dialog" aria-modal="true" style={{ width: 560, maxWidth: "94vw" }}>
        <div className="std-modal-head"><h3 style={{ margin: 0 }}>Raise a case task</h3><button className="icon-btn" onClick={onClose}><X size={16} /></button></div>
        <div className="std-modal-body stack" style={{ gap: 12 }}>
          <div className="gr-field"><span className="gr-lab">Task type</span>
            <div className="gr-seg">{["Fact-check", "Evidence", "Execution", "Ruling"].map((t) => <button key={t} className={type === t ? "on" : ""} onClick={() => setType(t)}>{t}</button>)}</div>
          </div>
          <label className="gr-field"><span className="gr-lab">Assignee</span><select className="input"><option>Admin · Ritu Nair</option><option>DPO · Kavita Menon</option></select></label>
          <label className="gr-field"><span className="gr-lab">Question / instruction</span><textarea className="input" rows={2} placeholder="Show when sharing with the marketing platform stopped for this customer." /></label>
          <label className="gr-field"><span className="gr-lab">Due date</span><input className="input" defaultValue="9 Dec 2026" /><span className="cell-sub" style={{ marginTop: 4 }}>Latest: 9 Dec · 3 days before case deadline — later dates disabled</span></label>
          {type === "Execution" && <p className="cm-impact"><ShieldCheck size={13} /> Execution adds a per-system completion checklist on Admin’s side.</p>}
        </div>
        <div className="std-modal-foot"><button className="btn" onClick={onClose}>Cancel</button><button className="btn primary" onClick={onClose}>Send task</button></div>
      </div>
    </div>
  );
}

/* ---- 3.5 Close with remedy (gated) ---- */
function CloseModal({ verdictRecorded, allVerified, responseSent, onClose, onDone }: { verdictRecorded: boolean; allVerified: boolean; responseSent: boolean; onClose: () => void; onDone: () => void; onOverride: () => void }) {
  const [override, setOverride] = useState(false);
  const [sent, setSent] = useState(false);
  const [reason, setReason] = useState("");
  const [evidence, setEvidence] = useState(false);
  const list = closeChecklist().map((c) => ({
    ...c,
    met: c.label.includes("Verdict") ? verdictRecorded : c.label.includes("systems") ? allVerified : c.label.includes("Response") ? responseSent : c.met,
  }));
  const allMet = list.every((c) => c.met);
  const unmet = list.filter((c) => !c.met);

  if (override) {
    return (
      <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <div className="modal std-modal" role="dialog" aria-modal="true" style={{ width: 560, maxWidth: "94vw" }}>
          <div className="std-modal-head"><h3 style={{ margin: 0 }}>Request override · {CASE.id}</h3><button className="icon-btn" onClick={onClose}><X size={16} /></button></div>
          <div className="std-modal-body stack" style={{ gap: 12 }}>
            {sent ? (
              <div className="cm-gate ok"><ShieldCheck size={16} /> Sent to Kavita Menon (DPO) for approval. Logged on the case.</div>
            ) : (
              <>
                <div className="gr-panel"><span className="gr-k">Unmet item</span><div style={{ fontSize: 13, fontWeight: 600 }}>{unmet[0]?.label ?? "—"}</div></div>
                <label className="gr-field"><span className="gr-lab">Reason (required)</span><textarea className="input" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. Remedy delivered outside connected systems — signed shredding certificate, branch archive" /></label>
                <button className={`gr-upload${evidence ? " done" : ""}`} onClick={() => setEvidence(true)}>{evidence ? <><Check size={15} /> shredding-certificate.pdf attached</> : <><ShieldCheck size={15} /> Attach evidence</>}</button>
                <p className="cm-impact"><Lock size={13} /> Goes to Kavita Menon (DPO) — self-approval is blocked (segregation of duties).</p>
              </>
            )}
          </div>
          <div className="std-modal-foot">
            {sent ? <button className="btn primary" onClick={onClose}>Done</button> : <>
              <button className="btn" onClick={() => setOverride(false)}>Back</button>
              <button className="btn primary" disabled={reason.trim().length < 5 || !evidence} onClick={() => setSent(true)}>Send for approval</button>
            </>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal std-modal" role="dialog" aria-modal="true" style={{ width: 560, maxWidth: "94vw" }}>
        <div className="std-modal-head"><h3 style={{ margin: 0 }}>Close {CASE.id} with remedy</h3><button className="icon-btn" onClick={onClose}><X size={16} /></button></div>
        <div className="std-modal-body stack" style={{ gap: 12 }}>
          <div className={`cm-gate ${allMet ? "ok" : ""}`} style={allMet ? undefined : { background: "color-mix(in srgb, var(--yellow,#eab308) 12%, transparent)", color: "var(--yellow-text,#92600a)" }}>
            {allMet ? <ShieldCheck size={16} /> : <AlertTriangle size={16} />}
            {allMet ? "Every item is met — closing is unlocked." : "Each item must be met before this case can close."}
          </div>
          <ul className="gr-check">
            {list.map((c) => (
              <li key={c.label} className={c.met ? "met" : ""}>
                <span className="gr-check-ic">{c.met ? <Check size={13} /> : <X size={12} />}</span>
                <span className="stack" style={{ gap: 0 }}><span style={{ fontSize: 13 }}>{c.label}</span>{!c.met && <span className="cell-sub">Fix in {c.fix}</span>}</span>
              </li>
            ))}
          </ul>
          <p className="cell-sub" style={{ margin: 0 }}>Can’t meet an item? <button className="row-link" onClick={() => setOverride(true)}>Request override</button> — routed to the DPO (the only bypass).</p>
        </div>
        <div className="std-modal-foot"><button className="btn" onClick={onClose}>Cancel</button><button className="btn primary" disabled={!allMet} onClick={onDone}><Lock size={14} /> Close case</button></div>
      </div>
    </div>
  );
}

/* ---- 4.3 Denial composer (split pane) ---- */
function DenialComposer({ onClose, onSend }: { onClose: () => void; onSend: () => void }) {
  const [text, setText] = useState("We have erased your marketing profile and app analytics data. Your loan records are retained because applicable lending regulation requires a 7-year retention of loan records.");
  const hasSection = /S\.\d/.test(text);
  return (
    <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal std-modal" role="dialog" aria-modal="true" style={{ width: 880, maxWidth: "96vw" }}>
        <div className="std-modal-head"><h3 style={{ margin: 0 }}>Denial composer · {CASE.id}</h3><button className="icon-btn" onClick={onClose}><X size={16} /></button></div>
        <div className="std-modal-body" style={{ padding: 0 }}>
          <div className="gr-deny">
            <div className="gr-deny-edit stack" style={{ gap: 10 }}>
              <div className="row" style={{ gap: 6, flexWrap: "wrap" }}>
                <span className="gr-sectionchip">S.12(3) erasure subject to retention</span>
                <span className="gr-sectionchip">S.6(4) consent withdrawal</span>
              </div>
              <textarea className="input" rows={8} value={text} onChange={(e) => setText(e.target.value)} />
              {!hasSection && <p className="cm-impact" style={{ color: "var(--yellow-text,#92600a)" }}><AlertTriangle size={13} /> Name the section and the specific obligation — vague phrases like “regulatory requirements” aren’t defensible.</p>}
              <div className="gr-locked"><Lock size={12} /> If you’re not satisfied with this response, you may approach the Data Protection Board of India. <span className="cell-sub">Set by DPO</span></div>
            </div>
            <div className="gr-deny-preview stack" style={{ gap: 8 }}>
              <span className="gr-lab">Preview · Email + portal</span>
              <div className="gr-preview-card">
                <strong>Response to your grievance {CASE.id}</strong>
                <p>{text}</p>
                <p className="gr-preview-locked">If you’re not satisfied with this response, you may approach the Data Protection Board of India.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="std-modal-foot">
          <button className="btn" onClick={onClose}>Save draft</button>
          <button className="btn primary" disabled={!hasSection} onClick={onSend}>Send response</button>
        </div>
      </div>
    </div>
  );
}

/* ---- 6.2 Seal pack (gated) ---- */
function SealModal({ onClose, onDone }: { onClose: () => void; onDone: () => void }) {
  return (
    <div className="modal-scrim" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal std-modal" role="dialog" aria-modal="true" style={{ width: 560, maxWidth: "94vw" }}>
        <div className="std-modal-head"><h3 style={{ margin: 0 }}>Seal case pack · {CASE.id}</h3><button className="icon-btn" onClick={onClose}><X size={16} /></button></div>
        <div className="std-modal-body stack" style={{ gap: 12 }}>
          <div className="cm-gate ok"><ShieldCheck size={16} /> Terminal state reached. Sealing freezes the record; later changes become visible amendments.</div>
          <div className="stack" style={{ gap: 6 }}>
            <strong style={{ fontSize: 13 }}>What will be sealed</strong>
            <ul className="cm-change-list"><li>Receipt stamp, acknowledgment & standing check</li><li>Verdict, evidence & per-system completion</li><li>Response + delivery receipt + onward-right line</li></ul>
          </div>
        </div>
        <div className="std-modal-foot"><button className="btn" onClick={onClose}>Cancel</button><button className="btn primary" onClick={onDone}><Lock size={14} /> Seal pack</button></div>
      </div>
    </div>
  );
}
