import { ReeveShell } from "@/components/reeve/ReeveShell";
import { AgentsView } from "@/components/reeve/AgentsView";

export const dynamic = "force-dynamic";

export default function ReeveAgentsPage() {
  return (
    <ReeveShell active="agents">
      <AgentsView />
    </ReeveShell>
  );
}
