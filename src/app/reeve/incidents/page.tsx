import { ReeveShell } from "@/components/reeve/ReeveShell";
import { IncidentsView } from "@/components/reeve/IncidentsView";

export const dynamic = "force-dynamic";

export default function ReeveIncidentsPage() {
  return (
    <ReeveShell active="incidents">
      <IncidentsView />
    </ReeveShell>
  );
}
