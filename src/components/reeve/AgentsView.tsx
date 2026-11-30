"use client";

import { useState } from "react";
import { Truck, TrendingUp, MessageSquare, Database, MoreHorizontal, AlertTriangle, Plus, type LucideIcon } from "lucide-react";
import { AGENTS, AGENT_SUMMARY, type Agent, type WorkStatus } from "@/lib/reeve/data";

const AGENT_ICON: Record<Agent["icon"], LucideIcon> = { ops: Truck, sales: TrendingUp, support: MessageSquare, finance: Database };
const WORK_TONE: Record<WorkStatus, string> = { "Awaiting approval": "amber", "Executing": "teal", "Verified": "green", "Investigating": "blue" };

function Spark({ pts, tone }: { pts: number[]; tone: string }) {
  const w = 120, h = 30, max = Math.max(...pts), min = Math.min(...pts);
  const span = max - min || 1;
  const d = pts.map((p, i) => `${(i / (pts.length - 1)) * w},${h - ((p - min) / span) * (h - 4) - 2}`).join(" ");
  return (
    <svg className={`rv-spark ${tone}`} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden>
      <polyline points={d} fill="none" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AutonomyBar({ a }: { a: Agent["autonomy"] }) {
  const total = a.act + a.ask + a.suggest || 1;
  const pc = (n: number) => `${(n / total) * 100}%`;
  return (
    <div className="rv-auto-bar">
      <span className="seg act" style={{ width: pc(a.act) }} />
      <span className="seg ask" style={{ width: pc(a.ask) }} />
      <span className="seg suggest" style={{ width: pc(a.suggest) }} />
    </div>
  );
}

function AgentCard({ a }: { a: Agent }) {
  const Icon = AGENT_ICON[a.icon];
  const total = a.autonomy.act + a.autonomy.ask + a.autonomy.suggest;
  return (
    <section className="rv-card">
      <header className="rv-card-head">
        <span className={`rv-agent-ic ${a.tone}`}><Icon size={17} strokeWidth={2} /></span>
        <div className="rv-card-id">
          <div className="rv-card-title">
            <strong>{a.name}</strong>
            <span className={`rv-status ${a.status === "Active" ? "green" : "amber"}`}><i /> {a.status}</span>
          </div>
          <span className="rv-card-sub">{a.role} · supervised by {a.supervisor}</span>
        </div>
        <span className="rv-sup-av">{a.supervisor.split(" ").map((w) => w[0]).join("")}</span>
        <button className="rv-more"><MoreHorizontal size={16} /></button>
      </header>

      <div className="rv-now"><span className="rv-now-dot" /> <strong>Now</strong> {a.now}{a.nowTasks ? ` · ${a.nowTasks}` : ""}</div>

      <div className="rv-stats">
        <div className="rv-stat"><span className="rv-stat-v">{a.tasks}</span><span className="rv-stat-l">tasks</span></div>
        <div className="rv-stat"><span className="rv-stat-v">{a.success}%</span><span className="rv-stat-l">success</span></div>
        <div className="rv-stat"><span className={`rv-stat-v${a.neededHelpHot ? " hot" : ""}`}>{a.neededHelp}%</span><span className="rv-stat-l">needed help</span></div>
        <div className="rv-stat"><span className="rv-stat-v">{a.saved}</span><span className="rv-stat-l">saved</span></div>
        <Spark pts={a.spark} tone={a.tone} />
      </div>

      <div className="rv-auto">
        <div className="rv-auto-head"><span className="rv-eyebrow">Autonomy by action</span><span className="rv-auto-count">{total} actions</span></div>
        <AutonomyBar a={a.autonomy} />
        <div className="rv-auto-legend">
          <span><i className="dot act" /> Act and report {a.autonomy.act}</span>
          <span><i className="dot ask" /> Ask first {a.autonomy.ask}</span>
          <span><i className="dot suggest" /> Suggest only {a.autonomy.suggest}</span>
        </div>
      </div>

      <div className="rv-recent">
        <span className="rv-eyebrow">Recent work</span>
        {a.recent.map((r, i) => (
          <div key={i} className="rv-recent-row">
            <span className="rv-recent-t">{r.title}</span>
            <span className={`rv-status ${WORK_TONE[r.status]}`}><i /> {r.status}</span>
            <span className="rv-recent-time">{r.time}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AgentsView() {
  const [range, setRange] = useState<"7" | "30">("7");
  return (
    <div className="rv-page">
      <header className="rv-page-head">
        <div>
          <p className="rv-eyebrow">Agents</p>
          <h1 className="rv-h1">AI workforce</h1>
        </div>
        <div className="rv-head-actions">
          <div className="rv-seg">
            <button className={range === "7" ? "on" : ""} onClick={() => setRange("7")}>7 days</button>
            <button className={range === "30" ? "on" : ""} onClick={() => setRange("30")}>30 days</button>
          </div>
          <button className="rv-btn"><Plus size={15} /> Add an agent</button>
        </div>
      </header>

      <div className="rv-summary">
        <div className="rv-sum-stats">
          <div className="rv-sum"><span className="rv-sum-v">{AGENT_SUMMARY.agents}</span><span className="rv-sum-l">agents</span></div>
          <div className="rv-sum"><span className="rv-sum-v">{AGENT_SUMMARY.tasks}</span><span className="rv-sum-l">tasks this week</span></div>
          <div className="rv-sum"><span className="rv-sum-v">{AGENT_SUMMARY.success}</span><span className="rv-sum-l">success rate</span></div>
          <div className="rv-sum"><span className="rv-sum-v">{AGENT_SUMMARY.saved}</span><span className="rv-sum-l">saved this week</span></div>
          <div className="rv-sum"><span className="rv-sum-v">{AGENT_SUMMARY.neededPerson}</span><span className="rv-sum-l">needed a person</span></div>
        </div>
        <div className="rv-alert"><AlertTriangle size={15} /> {AGENT_SUMMARY.alert}</div>
      </div>

      <div className="rv-grid">
        {AGENTS.map((a) => <AgentCard key={a.key} a={a} />)}
      </div>
    </div>
  );
}
