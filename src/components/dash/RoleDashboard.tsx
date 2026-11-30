import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { ROLE_DASH, type Tone } from "@/lib/rolenav/dashdata";
import { ROLE_SHORT, type RoleKey } from "@/lib/rolenav/ia";

const dot = (t?: Tone) => `rd-dot ${t ?? "gray"}`;

/**
 * Role-specific dashboard. One layout, driven by per-role fixtures: a KPI strip,
 * an action inbox ("what needs me now", newest statutory deadline first) and
 * role-specific side panels. Content differs per role; the route (/home) is shared.
 */
export function RoleDashboard({ role, firstName }: { role: RoleKey; firstName: string }) {
  const d = ROLE_DASH[role];
  return (
    <div className="stack" style={{ gap: 18 }}>
      <div className="stack" style={{ gap: 4 }}>
        <p className="dh-kicker">{ROLE_SHORT[role]} · Dashboard</p>
        <h1 className="inv-title" style={{ margin: 0 }}>Good to see you, {firstName}</h1>
        <p className="cell-sub" style={{ margin: 0, maxWidth: 760 }}>{d.home}</p>
      </div>

      {/* KPI strip */}
      <div className="rd-kpis">
        {d.kpis.map((k) => (
          <div key={k.label} className={`rd-kpi ${k.tone ?? "gray"}`}>
            <span className="rd-kpi-v">{k.value}</span>
            <span className="rd-kpi-l">{k.label}</span>
            {k.sub && <span className="rd-kpi-s">{k.sub}</span>}
          </div>
        ))}
      </div>

      <div className="rd-main">
        {/* Action inbox */}
        <section className="inv-card stack" style={{ gap: 2, padding: 0, overflow: "hidden" }}>
          <div className="rd-inbox-head">
            <strong>{d.inboxTitle}</strong>
            <span className="cell-sub">{d.inbox.length} items · soonest deadline first</span>
          </div>
          <ul className="rd-inbox">
            {d.inbox.map((it, i) => (
              <li key={i} className="rd-item">
                <span className={`rd-lane ${it.laneTone}`}>{it.lane}</span>
                <span className="rd-item-main">
                  <span className="rd-item-title">{it.title}</span>
                  <span className="cell-sub">{it.sub}</span>
                </span>
                <span className={`rd-sla ${it.slaTone}`}><Clock size={12} /> {it.sla}</span>
                <Link href={it.href} className="rd-cta">{it.cta} <ArrowRight size={13} /></Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Side panels */}
        <aside className="stack" style={{ gap: 14 }}>
          {d.panels.map((p) => (
            <section key={p.title} className="inv-card stack" style={{ gap: 10 }}>
              <strong style={{ fontSize: 13 }}>{p.title}</strong>
              {p.kind === "score" && p.score ? (
                <div className="stack" style={{ gap: 10 }}>
                  <div className="row" style={{ alignItems: "baseline", gap: 8 }}>
                    <span className="rd-score">{p.score.value}</span>
                    <span className={`rd-delta ${p.score.deltaTone}`}>{p.score.delta}</span>
                  </div>
                  <div className="stack" style={{ gap: 7 }}>
                    {p.score.factors.map((f) => (
                      <div key={f.label} className="rd-row">
                        <span className={dot(f.tone)} />
                        <span className="rd-row-l">{f.label}</span>
                        <span className="rd-row-m">{f.meta}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="stack" style={{ gap: 7 }}>
                  {(p.rows ?? []).map((r) => (
                    <div key={r.label} className="rd-row">
                      <span className={dot(r.tone)} />
                      <span className="rd-row-l">{r.label}</span>
                      <span className="rd-row-m">{r.meta}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}
        </aside>
      </div>
    </div>
  );
}
