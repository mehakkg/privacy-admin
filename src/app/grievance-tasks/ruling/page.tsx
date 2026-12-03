import { Shell } from "@/components/Shell";
import { ConflictRuling } from "@/components/grievance/ConflictRuling";

export const dynamic = "force-dynamic";

/** 4.1 — Conflict ruling (DPO full page). */
export default function ConflictRulingPage() {
  return (
    <Shell active="/grievance-tasks" title="Conflict ruling">
      <ConflictRuling />
    </Shell>
  );
}
