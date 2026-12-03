import Link from "next/link";
import { notFound } from "next/navigation";
import { PortalShell } from "@/components/portal/PortalShell";
import { DPGrievances } from "@/components/grievance/DPGrievances";
import { PORTALS, type PortalKey } from "@/lib/rolenav/portals";

export const dynamic = "force-dynamic";

const toneClass = (t?: string) => `pill ${t ?? "gray"}`;

/**
 * External portal surface — Home (no tab) renders the role's dashboard; any other
 * tab renders a scaffold so the flat nav is fully navigable. Drives both the Data
 * Principal and Data Processor portals from portals.ts.
 */
export default async function PortalPage({ params }: { params: Promise<{ role: string; tab?: string[] }> }) {
  const { role, tab } = await params;
  if (role !== "principal" && role !== "processor") notFound();
  const portal = PORTALS[role as PortalKey];
  const tabKey = tab?.[0] ?? "home";
  const navItem = portal.nav.find((n) => n.key === tabKey);

  // Real Data Principal grievances surface (1.1 / 1.2 / 5.1)
  if (role === "principal" && tabKey === "grievances") {
    return (
      <PortalShell portal={portal} activeKey="grievances">
        <div className="pt-hero"><p className="dh-kicker">{portal.title}</p></div>
        <DPGrievances />
      </PortalShell>
    );
  }

  if (tabKey !== "home" && navItem) {
    return (
      <PortalShell portal={portal} activeKey={tabKey}>
        <div className="pt-hero">
          <p className="dh-kicker">{portal.title}</p>
          <h1 className="inv-title" style={{ margin: 0 }}>{navItem.label}</h1>
        </div>
        <div className="pt-card stack" style={{ gap: 10 }}>
          <span className="pill blue" style={{ width: "fit-content" }}>Prototype screen</span>
          <p className="cell-sub" style={{ margin: 0, maxWidth: 560 }}>
            This is a task in the {portal.who === "Rahul Kapoor" ? "data principal" : "data processor"} portal’s flat navigation.
            The screen itself is out of scope for this nav pass — it’s scaffolded so the portal is fully navigable.
          </p>
          <Link href={portal.nav[0].href} className="btn sec" style={{ width: "fit-content" }}>← Back to home</Link>
        </div>
      </PortalShell>
    );
  }

  // Home dashboard
  return (
    <PortalShell portal={portal} activeKey="home">
      <div className="pt-hero">
        <p className="dh-kicker">{portal.title}</p>
        <h1 className="inv-title" style={{ margin: 0 }}>{portal.who === "Rahul Kapoor" ? `Hello, ${portal.who.split(" ")[0]}` : portal.who}</h1>
        <p className="cell-sub" style={{ margin: 0, maxWidth: 620 }}>{portal.tagline}</p>
      </div>

      <div className="pt-card" style={{ marginBottom: 16 }}>
        <div className="pt-grid" style={{ gridTemplateColumns: `repeat(${portal.stats.length}, 1fr)` }}>
          {portal.stats.map((s) => (
            <div key={s.label} className="pt-stat">
              <span className="pt-stat-v">{s.value}</span>
              <span className="pt-stat-l">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="stack" style={{ gap: 16 }}>
        {portal.sections.map((sec) => (
          <section key={sec.title} className="pt-card">
            <strong style={{ fontSize: 13.5 }}>{sec.title}</strong>
            <ul className="pt-list" style={{ marginTop: 8 }}>
              {sec.rows.map((r, i) => (
                <li key={i} className="pt-li">
                  <span className="pt-li-main">
                    <span className="pt-li-t">{r.title}</span>
                    <span className="cell-sub">{r.meta}</span>
                  </span>
                  {r.status && <span className={toneClass(r.statusTone)}>{r.status}</span>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="cell-sub" style={{ marginTop: 20, fontSize: 12 }}>
        Published contact: Data Protection Officer · Grievance Officer — privacy@meridian.example
      </p>
    </PortalShell>
  );
}
