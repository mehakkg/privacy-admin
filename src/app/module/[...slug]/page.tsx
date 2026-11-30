import Link from "next/link";
import { Shell } from "@/components/Shell";
import { getCurrentRole } from "@/lib/session";
import { MODULE_BY_KEY, visibleSubs, labelFor, type RoleKey, type Access } from "@/lib/rolenav/ia";

export const dynamic = "force-dynamic";

const INTERNAL: RoleKey[] = ["admin", "dpo", "ciso", "grievance_officer", "legal"];
const accessTone: Record<Access, string> = {
  Full: "green", Author: "blue", Approve: "blue", Implement: "yellow", Contribute: "yellow", Read: "gray", "—": "gray",
};

/**
 * Module scaffold — the landing surface for IA destinations that don't yet have
 * a dedicated page (the NEW modules in DPDP_Left_Nav_by_Role_v2.xlsx: Grievances
 * appeals/board/templates, DPIA, Contracts & DPAs, Compliance score, etc.).
 * Renders the module's place in the IA, the current role's access, and the
 * sub-tabs, so every nav row leads somewhere coherent instead of a 404.
 */
export default async function ModuleScaffold({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const roleRaw = await getCurrentRole();
  const role: RoleKey = (INTERNAL as string[]).includes(roleRaw) ? (roleRaw as RoleKey) : "admin";

  const moduleKey = slug[0];
  const subKey = slug[1];
  const m = MODULE_BY_KEY[moduleKey];

  if (!m) {
    return (
      <Shell active={`/module/${slug.join("/")}`}>
        <div className="stack" style={{ gap: 10 }}>
          <h1 className="inv-title">Module</h1>
          <p className="cell-sub">This module isn’t in the information architecture.</p>
          <Link href="/home" className="btn sec" style={{ width: "fit-content" }}>Back to dashboard</Link>
        </div>
      </Shell>
    );
  }

  const subs = visibleSubs(m, role);
  const activeSub = subs.find((s) => s.key === subKey) ?? subs.find((s) => s.href === `/module/${slug.join("/")}`);
  const title = labelFor(m, role);
  const access = activeSub ? activeSub.access[role] : (m.leafAccess?.[role] ?? "—");

  return (
    <Shell active={`/module/${slug.join("/")}`}>
      <div className="stack" style={{ gap: 16, maxWidth: 820 }}>
        <div className="stack" style={{ gap: 4 }}>
          <p className="dh-kicker">{m.macro}</p>
          <div className="row" style={{ gap: 10, alignItems: "center", flexWrap: "wrap" }}>
            <h1 className="inv-title" style={{ margin: 0 }}>{activeSub ? activeSub.label : title}</h1>
            {(m.isNew || activeSub?.isNew) && <span className="pill blue">New module</span>}
            <span className={`pill ${accessTone[access]}`}>{access === "—" ? "No access" : `${access} · your role`}</span>
          </div>
          {activeSub && <p className="cell-sub" style={{ margin: 0 }}>{title} · {m.macro}</p>}
        </div>

        {subs.length > 0 && (
          <div className="ms-tabs">
            {subs.map((s) => {
              const on = s === activeSub;
              const href = s.href.startsWith("/module/") ? s.href : s.href;
              return <Link key={s.key} href={href} className={`ms-tab${on ? " on" : ""}`}>{s.label}</Link>;
            })}
          </div>
        )}

        <div className="ms-scaffold inv-card">
          <div className="ms-badge">Prototype scaffold</div>
          <h2 style={{ margin: "0 0 6px" }}>{activeSub ? activeSub.label : title}</h2>
          <p className="cell-sub" style={{ margin: "0 0 14px", maxWidth: 620 }}>{m.basis}</p>
          <div className="ms-grid">
            <div className="ms-cell"><span className="ms-k">Macro group</span><span className="ms-v">{m.macro}</span></div>
            <div className="ms-cell"><span className="ms-k">Your access</span><span className="ms-v">{access === "—" ? "Hidden" : access}</span></div>
            <div className="ms-cell"><span className="ms-k">Status</span><span className="ms-v">{(m.isNew || activeSub?.isNew) ? "New — no page yet" : "Exists elsewhere"}</span></div>
          </div>
          <p className="cell-sub" style={{ margin: "14px 0 0", fontSize: 12.5 }}>
            This destination is part of the revised role-based navigation. The screen itself is out of scope for this nav pass — it’s scaffolded so every role’s sidebar is fully navigable.
          </p>
        </div>

        <Link href="/home" className="row-link" style={{ width: "fit-content" }}>← Back to dashboard</Link>
      </div>
    </Shell>
  );
}
