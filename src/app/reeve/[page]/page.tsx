import { notFound } from "next/navigation";
import { ReeveShell } from "@/components/reeve/ReeveShell";
import { REEVE_NAV, REEVE_FOOT } from "@/lib/reeve/data";

export const dynamic = "force-dynamic";

/** Scaffold for Reeve rail items beyond Agents + Incidents, so the nav is navigable. */
export default async function ReeveScaffold({ params }: { params: Promise<{ page: string }> }) {
  const { page } = await params;
  const item = [...REEVE_NAV, ...REEVE_FOOT].find((n) => n.key === page);
  if (!item) notFound();
  return (
    <ReeveShell active={page}>
      <div className="rv-page">
        <header className="rv-page-head">
          <div>
            <p className="rv-eyebrow">Reeve</p>
            <h1 className="rv-h1">{item.label}</h1>
          </div>
        </header>
        <div className="rv-card rv-scaffold">
          <span className="rv-status teal" style={{ width: "fit-content" }}><i /> Prototype</span>
          <p>This section of the Reeve workspace is scaffolded. The built screens in this prototype are <strong>Agents</strong> (AI workforce) and <strong>Incidents</strong>.</p>
          <div className="rv-head-actions">
            <a href="/reeve/agents" className="rv-btn">Go to Agents</a>
            <a href="/reeve/incidents" className="rv-ghost">Go to Incidents</a>
          </div>
        </div>
      </div>
    </ReeveShell>
  );
}
