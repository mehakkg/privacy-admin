"use client";

import { useMemo, useState } from "react";
import { Plus, Search, ArrowUpDown, ChevronRight } from "lucide-react";
import { INCIDENTS, INCIDENT_SUMMARY, INCIDENT_WEEKS, tabCounts, type Severity, type IncStatus, type Incident } from "@/lib/reeve/data";

const SEV_TONE: Record<Severity, string> = { High: "red", Medium: "amber", Low: "gray" };
const STATUS_TONE: Record<IncStatus, string> = { Open: "red", Monitoring: "teal", Resolved: "green" };
type Tab = "open" | "monitoring" | "resolved" | "all";

function Owners({ list }: { list: Incident["owners"] }) {
  return (
    <span className="rv-owners">
      <span className="rv-ov-stack">
        {list.map((o, i) => <span key={i} className={`rv-ov ${o.tone}`} style={{ marginLeft: i ? -7 : 0 }}>{o.name[0]}</span>)}
      </span>
      <span className="rv-ov-names">{list.map((o) => o.name).join(" and ")}</span>
    </span>
  );
}

export function IncidentsView() {
  const [tab, setTab] = useState<Tab>("all");
  const [q, setQ] = useState("");
  const c = tabCounts();

  const rows = useMemo(() => {
    const map: Record<Tab, (i: Incident) => boolean> = {
      open: (i) => i.status === "Open",
      monitoring: (i) => i.status === "Monitoring",
      resolved: (i) => i.status === "Resolved",
      all: () => true,
    };
    const ql = q.trim().toLowerCase();
    return INCIDENTS.filter(map[tab]).filter((i) => !ql || (i.title + i.id + i.sub).toLowerCase().includes(ql));
  }, [tab, q]);

  const maxWeek = Math.max(...INCIDENT_WEEKS.map(([h, m, l]) => h + m + l));

  return (
    <div className="rv-page">
      <header className="rv-page-head">
        <div>
          <p className="rv-eyebrow">Work</p>
          <h1 className="rv-h1">Incidents</h1>
        </div>
        <button className="rv-btn"><Plus size={15} /> Declare an incident</button>
      </header>

      <div className="rv-inc-cards">
        <div className="rv-inc-card">
          <span className="rv-inc-l">Open now</span>
          <span className="rv-inc-v red">{INCIDENT_SUMMARY.openNow}</span>
          <span className="rv-inc-s">{INCIDENT_SUMMARY.openSub}</span>
        </div>
        <div className="rv-inc-card">
          <span className="rv-inc-l">Monitoring</span>
          <span className="rv-inc-v">{INCIDENT_SUMMARY.monitoring}</span>
          <span className="rv-inc-s">{INCIDENT_SUMMARY.monitoringSub}</span>
        </div>
        <div className="rv-inc-card">
          <span className="rv-inc-l">Time to resolve</span>
          <span className="rv-inc-v">{INCIDENT_SUMMARY.resolveMedian}</span>
          <span className="rv-inc-s">{INCIDENT_SUMMARY.resolveSub}</span>
        </div>
        <div className="rv-inc-card">
          <div className="rv-chart-head"><span className="rv-inc-l">Per week · 8 weeks</span>
            <span className="rv-chart-legend"><i className="dot red" />High <i className="dot amber" />Medium <i className="dot gray" />Low</span>
          </div>
          <div className="rv-chart">
            {INCIDENT_WEEKS.map(([h, m, l], i) => {
              const u = 100 / maxWeek;
              return (
                <span key={i} className="rv-bar">
                  <span className="seg low" style={{ height: `${l * u}%` }} />
                  <span className="seg med" style={{ height: `${m * u}%` }} />
                  <span className="seg high" style={{ height: `${h * u}%` }} />
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <div className="rv-tabs-row">
        <div className="rv-tabs">
          {([["open", "Open", c.open], ["monitoring", "Monitoring", c.monitoring], ["resolved", "Resolved", c.resolved], ["all", "All", c.all]] as [Tab, string, number][]).map(([k, label, n]) => (
            <button key={k} className={tab === k ? "on" : ""} onClick={() => setTab(k)}>{label} <span className="rv-tab-n">{n}</span></button>
          ))}
        </div>
        <div className="rv-tools">
          <span className="rv-tbl-search"><Search size={14} /><input placeholder="Search incidents" value={q} onChange={(e) => setQ(e.target.value)} /></span>
          <button className="rv-ghost"><ArrowUpDown size={13} /> Severity</button>
        </div>
      </div>

      <div className="rv-table-wrap">
        <table className="rv-table">
          <thead>
            <tr><th>Incident</th><th>Severity</th><th>Status</th><th>Owners</th><th>Impact</th><th>Started</th><th aria-hidden></th></tr>
          </thead>
          <tbody>
            {rows.map((i) => (
              <tr key={i.id}>
                <td>
                  <div className="rv-inc-title"><span className="rv-inc-dot" /> <strong>{i.title}</strong> <span className="rv-inc-id">{i.id}</span></div>
                  <div className="rv-inc-sub">{i.sub}</div>
                </td>
                <td><span className={`rv-status ${SEV_TONE[i.severity]}`}><i /> {i.severity}</span></td>
                <td><span className={`rv-status ${STATUS_TONE[i.status]}`}><i /> {i.status}</span></td>
                <td><Owners list={i.owners} /></td>
                <td className="rv-impact">{i.impact}</td>
                <td className="rv-started">{i.started}</td>
                <td className="rv-chev"><ChevronRight size={15} /></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={7} className="rv-empty">No incidents in this view.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
